import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { ThemedText } from './themed-text';

interface FormInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const FormInput = React.forwardRef<TextInput, FormInputProps>(
  ({ label, error, style, ...props }, ref) => {
    const colorScheme = useColorScheme();
    const themeColors = Colors[colorScheme ?? 'light'];

    return (
      <View style={styles.container}>
        {label && (
          <ThemedText type="defaultSemiBold" style={styles.label}>
            {label}
          </ThemedText>
        )}
        <TextInput
          ref={ref}
          style={[
            styles.input,
            {
              borderColor: error ? '#f44336' : themeColors.icon,
              color: themeColors.text,
            },
            style,
          ]}
          placeholderTextColor={themeColors.icon}
          {...props}
        />
        {error && (
          <ThemedText style={styles.error}>{error}</ThemedText>
        )}
      </View>
    );
  }
);

FormInput.displayName = 'FormInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    height: 48,
  },
  error: {
    color: '#f44336',
    fontSize: 12,
    marginTop: 4,
  },
});
