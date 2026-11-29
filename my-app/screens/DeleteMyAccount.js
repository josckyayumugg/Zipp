import React from "react";
import {
  ScrollView,
  Text,
  StyleSheet,
  View,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GlobalStyles } from "../Constants";
import ConfirmDeleteAccount from "../Components/DeleteAccount";
import { useState } from "react";

export default function DeleteAccount({ onDeleteAccount }) {
  const [isVisible, setISVisible] = useState(false);
  const confirmDeletion = () => {
    setISVisible(true);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="person-remove-outline" size={38} color="#DC2626" />
      </View>

      <Text style={styles.title}>Delete Account</Text>

      <Text style={styles.subtitle}>
        We're sorry to see you go. You can permanently delete your KSMARTING
        account at any time.
      </Text>

      {/* Warning */}
      <View style={styles.warning}>
        <Ionicons name="warning-outline" size={22} color="#B45309" />

        <View style={styles.warningContent}>
          <Text style={styles.warningTitle}>Important Notice</Text>

          <Text style={styles.warningText}>
            Account deletion is permanent. Once your account is deleted, you may
            not be able to recover your information or account.
          </Text>
        </View>
      </View>

      {/* Information */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          What happens when you delete your account?
        </Text>

        <View style={styles.item}>
          <Ionicons name="person-outline" size={19} color="#DC2626" />
          <Text style={styles.itemText}>
            Your account and profile information will be deleted.
          </Text>
        </View>

        <View style={styles.item}>
          <Ionicons name="car-outline" size={19} color="#DC2626" />
          <Text style={styles.itemText}>
            Your associated product listings and requests will be removed or
            handled according to our data retention policy.
          </Text>
        </View>

        <View style={styles.item}>
          <Ionicons name="chatbubble-outline" size={19} color="#DC2626" />
          <Text style={styles.itemText}>
            You will lose access to your account-related activities and
            information.
          </Text>
        </View>

        <View style={styles.item}>
          <Ionicons name="log-out-outline" size={19} color="#DC2626" />
          <Text style={styles.itemText}>
            You will be signed out of KSMARTING.
          </Text>
        </View>
      </View>

      {/* Data retention */}
      <View style={styles.section}>
        <Text style={styles.heading}>Data Retention</Text>

        <Text style={styles.paragraph}>
          Certain information may be retained where required by law or when
          necessary for security, fraud prevention, or legitimate legal
          purposes.
        </Text>
      </View>

      {/* Before deleting */}
      <View style={styles.section}>
        <Text style={styles.heading}>Before you continue</Text>

        <Text style={styles.paragraph}>
          If you have any questions or need assistance before deleting your
          account, please contact our support team.
        </Text>
      </View>

      {/* Delete button */}
      <Pressable style={styles.deleteButton} onPress={confirmDeletion}>
        <Ionicons name="trash-outline" size={20} color="white" />

        <Text style={styles.deleteButtonText}>Delete My Account</Text>
      </Pressable>

      <Text style={styles.footer}>This action cannot be undone.</Text>
      {isVisible && <ConfirmDeleteAccount setIsDeleteVisible={setISVisible} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  iconContainer: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 16,
  },

  title: {
    fontSize: 26,
    fontFamily: "Roboto-Extrabold",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: "Roboto-Light",
    color: GlobalStyles.Primary_Grey,
    textAlign: "center",
    marginBottom: 24,
  },

  warning: {
    flexDirection: "row",
    backgroundColor: "#FEF3C7",
    padding: 14,
    borderRadius: 8,
    gap: 10,
    marginBottom: 22,
  },

  warningContent: {
    flex: 1,
  },

  warningTitle: {
    fontSize: 15,
    fontFamily: "Roboto-semibold",
    color: "#92400E",
    marginBottom: 5,
  },

  warningText: {
    fontSize: 13,
    lineHeight: 20,
    color: "#92400E",
    fontFamily: "Roboto-Light",
  },

  section: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 8,
    marginBottom: 16,
  },

  heading: {
    fontSize: 16,
    fontFamily: "Roboto-semibold",
    marginBottom: 14,
  },

  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 14,
  },

  itemText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: "Roboto-Light",
    color: "#444",
  },

  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: "Roboto-Light",
    color: "#555",
  },

  deleteButton: {
    backgroundColor: "#DC2626",
    padding: 16,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 8,
  },

  deleteButtonText: {
    color: "white",
    fontSize: 15,
    fontFamily: "Roboto-semibold",
  },

  footer: {
    fontSize: 12,
    color: GlobalStyles.Primary_Grey,
    textAlign: "center",
    marginTop: 14,
    fontFamily: "Roboto-Light",
  },
});
