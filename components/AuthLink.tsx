import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

type AuthLinkProps = {
  text: string;
  linkText: string;
  href: "/" | "/join";
};

export default function AuthLink({ text, linkText, href }: AuthLinkProps) {
  return (
    <View style={styles.linkWrapper}>
      <Text style={styles.text}>{text}</Text>
      <Link href={href} style={styles.link}>
        {linkText}
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  linkWrapper: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
  text: {
    color: "#fff",
  },
  link: {
    color: "#00C853",
    fontWeight: "bold",
  },
});