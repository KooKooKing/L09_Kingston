import React from 'react';
import {
    SectionList,
    StyleSheet,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const datasource = [
    {
        title: "Vowels",
        bgcolor: "skyblue",
        data: [
            { key: "a" },
            { key: "e" },
            { key: "i" },
            { key: "o" },
            { key: "u" },
        ],
    },
    {
        title: "Consonants",
        bgcolor: "khaki",
        data: [
            { key: "b" },
            { key: "c" },
            { key: "d" },
            { key: "f" },
            { key: "g" },
            { key: "h" },
            { key: "j" },
            { key: "k" },
            { key: "l" },
            { key: "m" },
            { key: "n" },
            { key: "p" },
            { key: "q" },
            { key: "r" },
            { key: "s" },
            { key: "t" },
        ],
    },
];

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
    },
    opacityStyle: {
        borderWidth: 1,
    },
});

const renderItem = ({ item }) => {
    return (
        <TouchableOpacity style={styles.opacityStyle}>
            <Text style={styles.textStyle}>{item.key}</Text>
        </TouchableOpacity>
    );
};

const App = () => {
    return (
        <View style={{ flex: 1 }}>
            <StatusBar hidden={true} />
            <SectionList
                sections={datasource}
                renderItem={renderItem}
                renderSectionHeader={({ section }) => (
                    <View style={{ backgroundColor: section.bgcolor, padding: 10 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{section.title}</Text>
                    </View>
                )}
                keyExtractor={(item, index) => index.toString()}
            />
        </View>
    );
};

export default App;
