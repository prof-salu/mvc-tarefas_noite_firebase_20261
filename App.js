import { StyleSheet, Text, View, TextInput, FlatList, ScrollView, Button } from 'react-native';
import { useEffect, useState } from 'react';
import Lembrete from './src/componentes/Lembrete';
import * as LembreteDAO from './src/dao/LembreteDAO';

export default function App() {
  const [editando, setEditando] = useState(null);
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [lembretes, setLembretes] = useState([]);

  useEffect(() => {
    const unsubscribe = LembreteDAO.ouvirLembretes(setLembretes);
    return () => unsubscribe();
  }, []);

  async function adicionarLembrete(){
    if(titulo.trim() === ''){
      return;
    }

    const novoLembrete = {
      titulo : titulo,
      conteudo : conteudo,
      dataCriacao : editando ? editando.dataCriacao : new Date().toISOString(),
      finalizado : editando ? editando.finalizado : false,
    }

    try{
      if(editando){
        await LembreteDAO.atualizar(editando.id, novoLembrete);
      }else{
        await LembreteDAO.adicionar(novoLembrete);
      }
      
    }catch(e){
      console.error('Erro ao salvar: ', e);
    }
    setTitulo('');
    setConteudo('');
    setEditando(null);
  }

  async function apagarLembrete(id){
    try{
      await LembreteDAO.apagar(id);
    }catch(e){
      console.error('Erro ao apagar lembrete:', e);
    }
  }

  function editarLembrete(lembrete){
    setEditando(lembrete);
    setTitulo(lembrete.titulo);
    setConteudo(lembrete.conteudo);
  }

  async function finalizarLembrete(lembrete){
    try{
      const lembreteAtualizado = {
        ...lembrete,
        finalizado : !lembrete.finalizado
      }
      await LembreteDAO.atualizar(lembrete.id, lembreteAtualizado);
    }catch(e){
      console.error('Falaha ao finalizar: ', e);
    }    
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas</Text>
      <ScrollView>
        <View style={styles.inputContainer}>

          <TextInput 
            style={styles.entrada}
            placeholder='Título'
            onChangeText={setTitulo}
            value={titulo} />
          
          <TextInput 
            style={styles.entrada}
            placeholder='Conteúdo'
            onChangeText={setConteudo}
            value={conteudo} />

          <Button title='Adicionar' onPress={adicionarLembrete}/>
        </View>
      </ScrollView>

      <FlatList 
        style={styles.lista}
        data={lembretes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
        <Lembrete item={item} onFinalizar={finalizarLembrete}
                  onApagar={apagarLembrete} onAtualizar={editarLembrete}/>)} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, padding: 20
  }, titulo: {
    fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20,
  }, inputContainer: {
    padding: 15, borderRadius: 5, borderWidth: 1, marginBottom: 60,
  }, entrada: {
    borderWidth: 1, padding: 5, marginBottom: 10,
  }, lista: {
    marginTop: 10,
  }
});
