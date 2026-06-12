import { View, Text, StyleSheet, Image } from 'react-native';

export default function PerfilScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.turma}>2º Ano 2TDS1</Text>
            <Text style={styles.nome}>Emílio Henrique dos Santos Favoretto</Text>
            <Image style={styles.imagem} source={require('../assets/Image_20260504_080851_591.jpeg')} resizeMode="contain" />
            <View style= {styles.container2}>
                <Text style={styles.cargo}>Full Stack: </Text>
                <Text style={styles.descricao}>Estudante de Desenvolvimento de Sistemas e entusiasta da tecnologia. Acredito que desenvolver aplicativos vai além de fazer telas funcionarem: é sobre resolver problemas reais e facilitar a vida das pessoas. </Text>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: '#f0f4ff',
        flexDirection: 'column',
        margin: 20
    },
    nome: {
        fontSize: 20,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 10
    },
    imagem: {
        width: 200,
        height: 200,
        borderRadius: 20
    },
    turma: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    container2: {
        backgroundColor: '#f0f4ff',
        margin: 25,
        backgroundColor: '#a5a5a525',
        padding: 10,
        borderRadius: 10,

        
    },
    cargo: {
        fontSize: 25,
        color: '#0e52b1',
        marginTop: 8,
        flexDirection: 'column',
    },
    descricao: {
        fontSize: 16,
        color: '#0c4594',
        marginTop: 8,
    }
});