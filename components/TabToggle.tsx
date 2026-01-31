import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { tabToggleStyles as styles } from "../styles/tab-toggle.styles";

type TabType = "all" | "pinned";

type TabToggleProps = {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
};

export function TabToggle({ activeTab, onTabChange }: TabToggleProps) {
  return (
    <View style={styles.tabContainer}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "all" && styles.activeTab]}
          onPress={() => onTabChange("all")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "all" && styles.activeTabText,
            ]}
          >
            Tümü
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "pinned" && styles.activeTab]}
          onPress={() => onTabChange("pinned")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "pinned" && styles.activeTabText,
            ]}
          >
            Sabitlenenler
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
