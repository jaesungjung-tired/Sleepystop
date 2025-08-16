import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, Platform } from "react-native";
import * as Notifications from "expo-notifications";

// 앱이 포그라운드일 때도 배너/소리를 허용
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [notification, setNotification] = useState<any>(null);

  useEffect(() => {
    // 알림 수신 리스너
    const subscription = Notifications.addNotificationReceivedListener((notif) => {
      setNotification(notif);
    });

    return () => subscription.remove();
  }, []);

  // 알림 보내기 (테스트 버튼용)
  const sendNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⏰ SleepyStop",
        body: "테스트 알림이 도착했습니다!",
        sound: true,
      },
      trigger: { seconds: 2 }, // 2초 뒤 알림
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SleepyStop 알림 테스트 앱</Text>
      <Button title="알림 보내기" onPress={sendNotification} />

      {notification && (
        <Text style={styles.notice}>
          마지막 알림: {notification.request.content.body}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  notice: {
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
});
