import React, { useState } from 'react';
import {
    View,
    Text,
    SectionList,
    StyleSheet,
    TextInput,
} from 'react-native';

export default function Bai6() {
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

    const [query, setQuery] = useState('');

    // Lọc quẻy
    const filteredData = DATA.map(section => {
        const filteredItems = section.data.filter(item =>
            item.toLowerCase().includes(query.toLowerCase())
        );
        return {
            title: section.title,
            data: filteredItems,
        };
    }).filter(section => section.data.length > 0 || query === '');
    // nếu có query thì bỏ section rỗng

    const renderItem = ({ item }: { item: string }) => (
        <View style={styles.item}>
            <Text style={styles.itemText}>{item}</Text>
        </View>
    );

    const renderSectionHeader = ({ section }: { section: { title: string } }) => (
        <View style={styles.header}>
            <Text style={styles.headerText}>{section.title}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchInput}
                placeholder="Nhập từ khóa tìm kiếm..."
                value={query}
                onChangeText={setQuery}
            />
            <SectionList
                sections={filteredData}
                keyExtractor={(item, index) => item + index}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
    },
    searchInput: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        marginHorizontal: 10,
        marginBottom: 10,
        borderRadius: 5,
        paddingHorizontal: 8,
    },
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
