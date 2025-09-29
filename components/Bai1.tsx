import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

type Employee = {
    id: string;
    name: string;
};

export default function Bai1() {
    // Dữ liệu 
    const employees: Employee[] = [
        { id: '1', name: 'Cheng Cheng' },
        { id: '2', name: 'Nguyễn Thị Lan Anh' },
        { id: '3', name: 'Hà Huyền Trang' },
        { id: '4', name: 'Nguyễn Thị Thu Quỳnh' },
        { id: '5', name: 'Phạm Phương Anh' },
        { id: '6', name: 'Chang Hà' },
        { id: '7', name: 'Hoàng Dương' },
        { id: '8', name: 'Hà Bảo Châu' },
    ];

    //  render item
    const renderItem = ({ item }: { item: Employee }) => (
        <View style={styles.item}>
            <Text style={styles.text}>{item.name}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={employees}                // mảng dữ liệu
                keyExtractor={(item) => item.id} // khoá cho mỗi item
                renderItem={renderItem}          // hiển thị từng item
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F3F4F6',
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    text: {
        fontSize: 18,
    },
});
