import {View, Text, StyleSheet, Switch, Button} from 'react-native';

export default function Lembrete({item, onFinalizar, onApagar, onAtualizar}){
    const dataFormatada = new Date(item.dataCriacao).toLocaleDateString('pt-BR');
    return(
        <View style={styles.container}>
            <View style={styles.info}>
                <Text style={[styles.titulo, item.finalizado && styles.finalizado]}>{item.titulo}</Text>
                <Text style={[styles.conteudo, item.finalizado && styles.finalizado]}>{item.conteudo}</Text>
                <Text style={[styles.dataCriacao, item.finalizado && styles.finalizado]}>Criado em: {dataFormatada}</Text>
            </View>
            <View style={styles.acoes}>
                <Switch 
                    value={item.finalizado}
                    onValueChange={() => onFinalizar(item)}/>
                <Button title='Editar' onPress={() => onAtualizar(item)}/>
                <Button title='Apagar' color='red' 
                        onPress={() => onApagar(item.id)}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 15, borderRadius: 5, marginBottom: 10, borderWidth: 1,
    }, info: {
        marginBottom: 10,
    }, titulo: {
        fontSize: 18, fontWeight: 'bold',
    }, conteudo: {
        fontSize: 14, marginTop: 5,
    }, dataCriacao: {
        fontSize: 12, marginTop: 10, color: '#999'
    }, acoes: {
        flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', 
        borderTopWidth: 1, borderTopColor: '#eee',
    }, finalizado: {
        textDecorationLine : 'line-through', color : '#aaa',
    }
});