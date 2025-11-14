import React, { useEffect } from "react";
import { Button, View, Platform } from "react-native";
import * as Notifications from "expo-notifications";

export default function Extra() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button
        title="Click me for notification"
        onPress={schedulePushNotification}
      />
    </View>
  );
}
