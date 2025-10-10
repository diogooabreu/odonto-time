import { View, StyleSheet } from 'react-native'
import { ReactNode } from 'react'

export default function ScreenContainer({children}: {children: ReactNode}) {
  return (
    <View style={styles.wrapper}>
        <View style={styles.background} />
        <View style={styles.container}>
            {children}
        </View>  
    </View>
  )
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        position: "relative",
    },
    background: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#40587C',
        zIndex: 0,
    },
    container: {
        flex: 1,
        gap: 10,
        padding: 16,
        zIndex: 1
    }
});