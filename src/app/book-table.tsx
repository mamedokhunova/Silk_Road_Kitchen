import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBooking } from '@/context/booking-context';
import { bookingTimes, findAlternativeTime, findFreeTable } from '@/data/table-availability';

type DateOption = {
  value: string;
  label: string;
};

function getDateOptions(): DateOption[] {
  return Array.from({ length: 5 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return {
      value,
      label: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    };
  });
}

type SlotChoice = {
  time: string;
  alternative?: boolean;
};

export default function BookTableScreen() {
  const router = useRouter();
  const { setDraft } = useBooking();
  const dates = getDateOptions();
  const [date, setDate] = useState(dates[0].value);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [choice, setChoice] = useState<SlotChoice | null>(null);
  const [message, setMessage] = useState('');
  const today = dates[0].value;
  const visibleTimes = bookingTimes.filter((time) => {
    if (date !== today) return true;
    return new Date(`${date}T${time}:00`).getTime() > Date.now();
  });

  function checkTime(time: string, isAlternative = false) {
    const table = findFreeTable(time, guests);
    if (table) {
      setChoice({ time, alternative: isAlternative });
      setMessage(
        `${time} is available. Table ${table.number} fits your party of ${guests}.`,
      );
      return;
    }

    const alternative = findAlternativeTime(time, guests);
    setChoice(null);
    if (alternative) {
      setMessage(`${time} is full. ${alternative} is available instead.`);
      return;
    }
    setMessage(`There are no later open times that fit a party of ${guests}.`);
  }

  function continueBooking() {
    if (!name.trim() || !phone.trim()) {
      setMessage('Enter your name and phone number to continue.');
      return;
    }
    if (!choice) {
      setMessage('Choose an available time before continuing.');
      return;
    }
    const table = findFreeTable(choice.time, guests);
    if (!table) {
      setMessage('That time is no longer available. Please choose another time.');
      setChoice(null);
      return;
    }
    setDraft({
      date,
      time: choice.time,
      guests,
      customer: { name: name.trim(), phone: phone.trim() },
      table,
    });
    router.push('/pre-order');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.subtitle}>Choose a day, time, and party size.</Text>

        <Text style={styles.label}>Your name</Text>
        <TextInput
          accessibilityLabel="Your name"
          autoCapitalize="words"
          onChangeText={setName}
          placeholder="Name"
          placeholderTextColor="#846D5F"
          style={styles.input}
          value={name}
        />

        <Text style={styles.label}>Phone number</Text>
        <TextInput
          accessibilityLabel="Phone number"
          keyboardType="phone-pad"
          onChangeText={setPhone}
          placeholder="+998"
          placeholderTextColor="#846D5F"
          style={styles.input}
          value={phone}
        />

        <Text style={styles.label}>Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateList}>
          {dates.map((option) => (
            <ChoiceButton
              key={option.value}
              label={option.label}
              selected={date === option.value}
              onPress={() => {
                setDate(option.value);
                setChoice(null);
                setMessage('');
              }}
            />
          ))}
        </ScrollView>

        <Text style={styles.label}>Guests</Text>
        <View style={styles.guestRow}>
          <Text style={styles.guestText}>{guests} {guests === 1 ? 'guest' : 'guests'}</Text>
          <View style={styles.stepper}>
            <StepButton
              label="−"
              accessibilityLabel="Remove one guest"
              disabled={guests <= 1}
              onPress={() => {
                setGuests((current) => Math.max(1, current - 1));
                setChoice(null);
                setMessage('');
              }}
            />
            <StepButton
              label="+"
              accessibilityLabel="Add one guest"
              disabled={guests >= 8}
              onPress={() => {
                setGuests((current) => Math.min(8, current + 1));
                setChoice(null);
                setMessage('');
              }}
            />
          </View>
        </View>

        <Text style={styles.label}>Available times</Text>
        <View style={styles.timeGrid}>
          {visibleTimes.map((time) => {
            const available = Boolean(findFreeTable(time, guests));
            const selected = choice?.time === time;
            return (
              <Pressable
                key={time}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => checkTime(time)}
                style={[
                  styles.timeButton,
                  available ? styles.timeAvailable : styles.timeFull,
                  selected && styles.timeSelected,
                ]}>
                <Text style={[styles.timeText, selected && styles.timeTextSelected]}>{time}</Text>
                <Text style={[styles.availabilityText, selected && styles.timeTextSelected]}>
                  {available ? 'Available' : 'Full'}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {visibleTimes.length === 0 ? (
          <Text style={styles.noTimes}>No times remain today. Please choose another date.</Text>
        ) : null}

        {message ? (
          <View accessibilityLiveRegion="polite" style={styles.messageCard}>
            <Text style={styles.messageText}>{message}</Text>
            {message.includes('is full.') && (() => {
              const alternative = findAlternativeTime(
                bookingTimes.find((time) => message.startsWith(`${time} is full`)) ?? '',
                guests,
              );
              return alternative ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => checkTime(alternative, true)}
                  style={styles.alternativeButton}>
                  <Text style={styles.alternativeLabel}>Use {alternative}</Text>
                </Pressable>
              ) : null;
            })()}
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={continueBooking}
          style={({ pressed }) => [styles.continueButton, pressed && styles.pressed]}>
          <Text style={styles.continueLabel}>Continue</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function ChoiceButton({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.dateButton, selected && styles.dateSelected]}>
      <Text style={[styles.dateLabel, selected && styles.dateLabelSelected]}>{label}</Text>
    </Pressable>
  );
}

function StepButton({
  label,
  accessibilityLabel,
  disabled,
  onPress,
}: {
  label: string;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.stepButton, disabled && styles.stepButtonDisabled]}>
      <Text style={styles.stepLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF8ED',
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 36,
    gap: 10,
  },
  eyebrow: {
    color: '#8C492F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.7,
  },
  title: {
    color: '#35231C',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    marginBottom: 10,
    color: '#604A3E',
    fontSize: 16,
  },
  label: {
    marginTop: 10,
    color: '#35231C',
    fontSize: 16,
    fontWeight: '700',
  },
  input: {
    minHeight: 56,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#D8BE9D',
    borderRadius: 14,
    color: '#35231C',
    backgroundColor: '#FFFFFF',
    fontSize: 17,
  },
  dateList: {
    gap: 8,
    paddingVertical: 4,
  },
  dateButton: {
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#F5E8D5',
  },
  dateSelected: {
    backgroundColor: '#A64227',
  },
  dateLabel: {
    color: '#604A3E',
    fontSize: 15,
    fontWeight: '700',
  },
  dateLabelSelected: {
    color: '#FFFFFF',
  },
  guestRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#F5E8D5',
  },
  guestText: {
    color: '#35231C',
    fontSize: 17,
    fontWeight: '700',
  },
  stepper: {
    flexDirection: 'row',
    gap: 10,
  },
  stepButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#A64227',
  },
  stepButtonDisabled: {
    opacity: 0.45,
  },
  stepLabel: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeButton: {
    width: '31%',
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
    gap: 3,
  },
  timeAvailable: {
    backgroundColor: '#F0E8D4',
    borderColor: '#A9B08B',
  },
  timeFull: {
    backgroundColor: '#F5E8E3',
    borderColor: '#D6B5A8',
  },
  timeSelected: {
    backgroundColor: '#A64227',
    borderColor: '#A64227',
  },
  timeText: {
    color: '#35231C',
    fontSize: 17,
    fontWeight: '700',
  },
  availabilityText: {
    color: '#604A3E',
    fontSize: 12,
    fontWeight: '600',
  },
  timeTextSelected: {
    color: '#FFFFFF',
  },
  messageCard: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#F5E8D5',
    gap: 12,
  },
  messageText: {
    color: '#35231C',
    fontSize: 16,
    lineHeight: 23,
  },
  noTimes: {
    color: '#604A3E',
    fontSize: 15,
    lineHeight: 22,
  },
  alternativeButton: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#A64227',
  },
  alternativeLabel: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  continueButton: {
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: '#A64227',
  },
  continueLabel: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.82,
  },
});
