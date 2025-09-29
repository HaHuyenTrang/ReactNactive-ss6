import React from 'react';
import {
    View,
    Text,
    SectionList,
    StyleSheet,
} from 'react-native';

export default function Bai5() {
    // Dữ liệu SectionList
    const DATA = [
        {
            title: 'Điện thoại',
            data: ['iPhone 14 plus', 'Samsung Galaxy ultra', 'Xiaomi 12T Pro'],
        },
        {
            title: 'Laptop',
            data: ['MacBook ', 'Dell vro 360', 'HP Envy'],
        },
        {
            title: 'Máy tính bảng',
            data: ['iPad Pro', 'Samsung '],
        },
    ];

    // hthi item
    const renderItem = ({ item }: { item: string }) => (
        <View style={styles.item}>
            <Text style={styles.itemText}>{item}</Text>
        </View>
    );

    // hthi header
    const renderSectionHeader = ({
        section: { title },
    }: {
        section: { title: string };
    }) => (
        <View style={styles.header}>
            <Text style={styles.headerText}>{title}</Text>
        </View>
    );

    return (
        <SectionList
            sections={DATA}
            keyExtractor={(item, index) => item + index}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
        />
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 10,
        backgroundColor: '#f0f0f0',
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    itemText: {
        fontSize: 16,
    },
});
