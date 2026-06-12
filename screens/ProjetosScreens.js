import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

export default function TarefasScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Projetos</Text>
            <View style={styles.tarefas1}>
                <Text>Projeto 1</Text>
                <TouchableOpacity style={styles.botao1} onPress={() => Linking.openURL('https://github.com/emiliofavoretto/pokemon-api-react-native')}>
                    <Text style={styles.textoBotao}>Ver Projeto no GitHub</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.tarefas2}>
                <Text>Projeto 1</Text>
                <TouchableOpacity style={styles.botao1} onPress={() => Linking.openURL('https://github.com/emiliofavoretto/App-Escolar-com-Drawer')}>
                    <Text style={styles.textoBotao}>Ver Projeto no GitHub</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.tarefas3}>
                <Text style={styles.github}><TouchableOpacity style={styles.botao1} onPress={() => Linking.openURL('https://github.com/emiliofavoretto')}>
                    <Text style={styles.textoBotaoL}>github</Text>
                </TouchableOpacity></Text>
                <Text style={styles.linkedin}><Text style={styles.github}><TouchableOpacity style={styles.botao1} onPress={() => Linking.openURL('https://github.com/emiliofavoretto/pokemon-api-react-native')}>
                    <Text style={styles.textoBotaoL}>linkedin</Text>
                </TouchableOpacity></Text></Text>
                <Text style={styles.email}><Text style={styles.github}><TouchableOpacity style={styles.botao1} onPress={() => Linking.openURL('favorettoemilio@gmail.com')}>
                    <Text style={styles.textoBotaoL}>e-mail</Text>
                </TouchableOpacity></Text></Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        flexDirection: 'column',
        gap: 20
    },
    tarefas1: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
        backgroundColor: '#dfdfdf50',
        width: 300,
        height: 120,
        borderRadius: 20
    },
    tarefas2: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
        backgroundColor: '#dfdfdf50',
        width: 300,
        height: 120,
        borderRadius: 20
    },
    tarefas3: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
        backgroundColor: '#dfdfdf50',
        width: 300,
        height: 120,
        borderRadius: 20,
        flexDirection: 'row',
        gap: 20
    },
    titulo: {
        fontSize: 30,
        color: '#0f2dc2'
    },
    textoBotao: {
        display: 'flex',
        alignItems: 'center',
        fontSize: 25,
        color: '#fffffff',
        justifyContent: 'center',
        color: '#000000'
    },
    github: {
        borderRadius: 10,
        width: 50,
        height: 50,
        backgroundColor: '#ee0000',
    },
    linkedin: {
        borderRadius: 10,
        width: 50,
        height: 50,
        backgroundColor: '#1800ee',
    },
    email: {
        borderRadius: 10,
        width: 50,
        height: 50,
        backgroundColor: '#30ee00',
    }
});