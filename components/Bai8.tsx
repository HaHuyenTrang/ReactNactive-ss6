import React, { useState } from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
const initialPosts = [
    {
        id: '1',
        title: 'React Native là gì?',
        author: 'John Doe',
        date: '2021-09-01'
    },
    {
        id: '2',
        title: 'Làm quen với Redux',
        author: 'Jane Smith',
        date: '2021-09-05'
    },
];

const newPosts = [
    {
        id: '3',
        title: 'Giới thiệu về JavaScript',
        author: 'Alice Johnson',
        date: '2021-09-10'
    },
    {
        id: '4',
        title: 'Hướng dẫn CSS Flexbox',
        author: 'Bob Brown',
        date: '2021-09-12'
    },
    {
        id: '5',
        title: 'Học lập trình web từ đâu?',
        author: 'Charlie Davis',
        date: '2021-09-15'
    },
];

export default function Bai8() {
    const [posts, setPosts] = useState(initialPosts);
    const [loadingMore, setLoadingMore] = useState(false);

    // Hàm load thêm bài viết
    const loadMorePosts = () => {
        // tránh load nhiều lần
        if (loadingMore) return;

        setLoadingMore(true);
        setTimeout(() => {
            setPosts((prev) => [...prev, ...newPosts]);
            setLoadingMore(false);
        }, 1500);
    };

    const renderHeader = () => (
        <View style={styles.header}>
            <Text style={styles.headerText}>
                Danh sách bài viết ({posts.length})
            </Text>
        </View>
    );

    // Footer hiển thị spinner khi load more
    const renderFooter = () => {
        if (!loadingMore) return null;
        return (
            <View style={styles.footer}>
                <ActivityIndicator size="small" color="#0000ff" />
                <Text> Đang tải thêm...</Text>
            </View>
        );
    };

    return (
        <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }: { item: any }) => (
                <View style={{ padding: 10, backgroundColor: 'white', marginVertical: 5, borderRadius: 8 }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.title}</Text>
                    <Text style={{ color: 'green' }}>Tác giả: {item.author}</Text>
                    <Text>Ngày đăng: {item.date}</Text>
                </View>
            )}
            ListHeaderComponent={renderHeader}
            ListFooterComponent={renderFooter}
            onEndReached={loadMorePosts}
            onEndReachedThreshold={0.5}
        />
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 10,
        backgroundColor: "#eee",
    },
    headerText: {
        fontSize: 18,
        fontWeight: "bold",
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderColor: "#ccc",
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
    },
    footer: {
        padding: 10,
        alignItems: "center",
    },
});
