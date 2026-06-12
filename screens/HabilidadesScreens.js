
import { View, Text, StyleSheet } from 'react-native';

export default function HabilidadeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.name}>Bem-vindo</Text>
            
            <View style={styles.container2}>
                <Text style={styles.text}>Habilidades:</Text>
                
                {/* REMOVIDO: O <Text style={styles.explicacao}> que envolvia a View */}
                <View style={styles.container3}>
                    {/* Agora cada texto tem sua própria chave de estilo única */}
                    <Text style={styles.text1}>Javascript</Text>
                    <Text style={styles.text2}>React Native</Text>
                    <Text style={styles.text3}>Postgres SQL</Text>
                    <Text style={styles.text4}>Node.js</Text>
                    <Text style={styles.text5}>Full Stack</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f4ff',
    },
    name: {
        fontSize: 40,
        marginBottom: 12,
    },
    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
        marginBottom: 10, // Adicionado para dar espaço até a lista
    },
    container2: {
        alignItems: 'center',
        margin: 25,
        backgroundColor: '#a5a5a525',
        padding: 15,
        borderRadius: 10,
        width: 300,
        height: 250
    },
    container3: {
        alignItems: 'center', // Alinha os textos no centro verticalmente
    },
    // CORREÇÃO: Cada estilo agora é único e não se sobrescreve
    text1: {
        color: '#eab308', // Amarelo Javascript
        fontSize: 20,
        fontWeight: '600',
    },
    text2: {
        color: '#06b6d4', // Ciano React Native
        fontSize: 20,
        fontWeight: '600',
    },
    text3: {
        color: '#334155', // Azul escuro Postgres
        fontSize: 20,
        fontWeight: '600',
    },
    text4: {
        color: '#22c55e', // Verde Node.js
        fontSize: 20,
        fontWeight: '600',
    },
    text5: {
        color: '#6366f1', // Roxo Full Stack
        fontSize: 20,
        fontWeight: 'bold',
    }
});
