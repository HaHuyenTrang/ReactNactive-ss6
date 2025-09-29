import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';

export default function Bai3() {
    const [data, setData] = useState([
        { id: '1', name: 'Nhân viên 1' },
        { id: '2', name: 'Nhân viên 2' },
        { id: '3', name: 'Nhân viên 3' },
    ]);

    //  tải dữ liệu
    const loadMore = () => {
        const moreData = [
            { id: Date.now().toString(), name: 'dữ liệu mới ' + (data.length + 1) },
        ];
        setData([...data, ...moreData]);
    };

    const renderItem = ({ item }: { item: { id: string; name: string } }) => (
        <View style={styles.item}>
            <Text style={styles.text}>{item.name}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                // Headertiêu đề
                ListHeaderComponent={
                    <Text style={styles.header}>Danh sách nhân viên</Text>
                }
                // Footer "Tải thêm"
                ListFooterComponent={
                    <View style={styles.footer}>
                        <Button title="Tải thêm" onPress={loadMore} />
                    </View>
                }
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
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    text: {
        fontSize: 16,
    },
    footer: {
        marginTop: 10,
        alignItems: 'center',
    },
});
