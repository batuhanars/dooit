import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  BaseToast,
  BaseToastProps,
  ErrorToast,
} from "react-native-toast-message";
import { Colors } from "../../constants/colors";
import { View } from "react-native";

/*
  1. Başarılı (Success) Toast
  2. Hata (Error) Toast
  3. Bilgi (Info) Toast (Opsiyonel)
*/

const toastConfig = {
  success: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: Colors.cardGreen,
        backgroundColor: Colors.cardGreen,
        borderRadius: 12,
        height: 60,
        width: "90%",
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "700",
        color: Colors.text,
      }}
      text2Style={{
        fontSize: 14,
        color: Colors.text,
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingLeft: 10,
            height: "100%",
          }}
        >
          <Ionicons name="checkmark-circle" size={24} color={Colors.text} />
        </View>
      )}
    />
  ),

  error: (props: BaseToastProps) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftColor: Colors.cardPink,
        backgroundColor: Colors.cardPink,
        borderRadius: 12,
        height: 60,
        width: "90%",
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "700",
        color: "white",
      }}
      text2Style={{
        fontSize: 14,
        color: "white",
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingLeft: 10,
            height: "100%",
          }}
        >
          <Ionicons name="alert-circle" size={24} color="white" />
        </View>
      )}
    />
  ),

  info: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: Colors.cardYellow,
        backgroundColor: Colors.cardYellow,
        borderRadius: 12,
        height: 60,
        width: "90%",
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "700",
        color: Colors.text,
      }}
      text2Style={{
        fontSize: 14,
        color: Colors.text,
      }}
      renderLeadingIcon={() => (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingLeft: 10,
            height: "100%",
          }}
        >
          <Ionicons name="information-circle" size={24} color={Colors.text} />
        </View>
      )}
    />
  ),
};

export { toastConfig };
