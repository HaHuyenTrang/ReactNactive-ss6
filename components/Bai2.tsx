import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';

export default function Bai2() {
    // lưu danh sách
    const [data, setData] = useState<{ id: string; name: string }[]>([]);

    //  thêm dữ liệu
    const addData = () => {
        const newItem = { id: Date.now().toString(), name: 'dữ liệu thêm' };
        setData([...data, newItem]);
    };

    //  render item
    const renderItem = ({ item }: { item: { id: string; name: string } }) => (
        <View style={styles.item}>
            <Text style={styles.text}>{item.name}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Button title="Thêm dữ liệu" onPress={addData} />

            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                // danh sách rỗng, hiện Text
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Không có dữ liệu</Text>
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
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    text: {
        fontSize: 18,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#888',
    },
});
