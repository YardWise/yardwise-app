import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountSecurityProps {
  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

function RowButton({
  label,
  onPress,
  destructive,
}: {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Text
        variant="body"
        style={[styles.rowText, destructive && styles.destructiveText]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function AccountSecurity({
  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: AccountSecurityProps) {
  return (
  <View style={styles.card}>
       <Text variant="h3" style={styles.title}>
         Security & legal
       </Text>
 
       {/* ORIGINAL logout / delete (unchanged behavior) */}
       <View style={styles.actions}>
         <Pressable onPress={onLogout} style={styles.actionRow}>
           <Text>Log out</Text>
         </Pressable>
 
         <Pressable onPress={onDeleteAccount} style={styles.actionRow}>
           <Text style={styles.destructiveText}>
             Delete account
           </Text>
         </Pressable>
       </View>
 
       {/* Divider */}
       <View style={styles.divider} />
 
       {/* Legal links — NEW row style */}
       <View style={styles.legalRow}>
         <Pressable onPress={onPrivacy}>
           <Text muted style={styles.legalText}>
             Privacy policy
           </Text>
         </Pressable>
 
         <Text muted>•</Text>
 
         <Pressable onPress={onTerms}>
           <Text muted style={styles.legalText}>
             Terms of service
           </Text>
         </Pressable>
       </View>
     </View>
  );
}
const styles = StyleSheet.create({
  card: {
    maxWidth: 1100,
    width: "100%",
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,
    gap: 16,

    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  title: {
    marginBottom: 4,
  },

  actions: {
    gap: 12,
  },

  actionRow: {
    paddingVertical: 8,
  },

  destructiveText: {
    color: theme.colors.error ?? "#B42318",
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: theme.colors.neutralGrey,
    opacity: 0.2,
    marginVertical: 4,
  },

  legalRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  legalText: {
    fontSize: 13,
  },
});
