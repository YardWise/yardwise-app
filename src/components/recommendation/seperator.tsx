import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";

export default function Divider() {

  return (
    <View>
      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 3,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});