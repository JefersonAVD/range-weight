import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import MaskInput, { createNumberMask } from 'react-native-mask-input';


const kgMask = createNumberMask({
    delimiter: '.',
    separator: ',',
    precision: 1,
})

const TabCalculatorScreen = () => {
    // Percentuais fixos para 1 a 12 repetições
    const percentuais = [100, 95, 93, 90, 87, 85, 83, 80, 77, 75, 70];
    const reps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];

    const [valores, setValores] = useState(Array(12).fill(''));

    const newHandler = (text: string, index: number) => {

        const cleanText = text.replace(/[.,]/g, '');

        if (cleanText === '') {
            const copia = [...valores];
            copia[index] = '0,0';
            setValores(copia);
            return;
        }

        const novoValor = parseInt(cleanText);
        const percentualBase = percentuais[index];
        const novosValores = percentuais.map((p) => {
            const baseValue = (novoValor * (p / percentualBase)) * 0.1;

            const formattedValue = baseValue.toFixed(1);

            const numberValue = formattedValue.includes('.0')
                ? parseFloat(formattedValue) * 10
                : parseFloat(formattedValue);

            const finalValue = numberValue % 1 !== 0
                ? Math.floor(numberValue * 2) / 2 * 10
                : Math.floor(numberValue * 2) / 2;

            return p === percentualBase ? formattedValue : finalValue;
        });
        setValores(novosValores);
    };


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculadora de Carga Automática</Text>
            <View style={styles.headerRow}>
                <Text style={[styles.cell, styles.headerText]}>Reps</Text>
                <Text style={[styles.cell, styles.headerText]}>%</Text>
                <Text style={[styles.cell, styles.headerText]}>Peso (kg)</Text>
            </View>

            <FlatList
                data={percentuais}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item, index }) => (
                    <View style={styles.row}>
                        <Text style={styles.cell}>{reps[index]}</Text>
                        <Text style={styles.cell}>{item}%</Text>
                        <MaskInput
                            style={[styles.cell, styles.input]}
                            keyboardType="numeric"
                            value={valores[index].toString()}
                            onChangeText={(text) => newHandler(text, index)}
                            placeholder="0"
                            mask={kgMask}
                        />
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 40,
        flex: 1,
        padding: 20,
        width: '100%',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        backgroundColor: '#eee',
        paddingVertical: 8,
    },
    headerText: {
        fontWeight: 'bold',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingVertical: 6,
    },
    cell: {
        flex: 1,
        textAlign: 'center',
        fontSize: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingVertical: 4,
        marginHorizontal: 4,
        textAlign: 'center',
    },
});

export default TabCalculatorScreen;
