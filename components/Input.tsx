import { TextInput, StyleSheet } from 'react-native'
import React from 'react'

type InputProps = {
    placeholder: string;
    value?: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
}

export default function Input({
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false
}: InputProps) {
  return (
      <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#ccc"
          value = {value}
          onChangeText = {onChangeText}
          secureTextEntry={secureTextEntry}
        />
  )
}

const styles = StyleSheet.create({
    input: {
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: "#000",
        borderWidth: 1,
        borderColor: "#ccc",
    }
})