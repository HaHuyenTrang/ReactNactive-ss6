import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Button,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';

export default function Bai4() {
    const [data, setData] = useState([
        { id: '1', name: 'Nhân viên 1' },
        { id: '2', name: 'Nhân viên 2' },
        { id: '3', name: 'Nhân viên 3' },
    ]);
    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    // Kéo xuống để làm mới
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setData([
                { id: '1', name: 'Nhân viên 1' },
                { id: '2', name: 'Nhân viên 2' },
                { id: '3', name: 'Nhân viên 3' },
            ]);
            setRefreshing(false);
        }, 1500);
    };

    // Tải thêm khi kéo xuống cuối
    const loadMore = () => {
        if (loadingMore) return;
        setLoadingMore(true);
        setTimeout(() => {
            const newItem = {
                id: Date.now().toString(),
                name: `Nhân viên ${data.length + 1}`,
            };
            setData([...data, newItem]);
            setLoadingMore(false);
        }, 1500);
    };

    type Employee = { id: string; name: string };

    const renderItem = ({ item }: { item: Employee }) => (
        <View style={styles.item}>
            <Text style={styles.text}>{item.name}</Text>
        </View>
    );

    return (
        <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onEndReached={loadMore}
            onEndReachedThreshold={0.1}
            ListFooterComponent={
                loadingMore ? <ActivityIndicator size="large" color="blue" /> : null
            }
        />
    );
}

const styles = StyleSheet.create({
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    text: {
        fontSize: 16,
    },
});
