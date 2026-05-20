import { addDoc, collection, updateDoc, deleteDoc,
         doc, onSnapshot } from 'firebase/firestore';
import {db} from '../../firebaseconfig';

//Criando a conexão com o banco de dados
const lembretesCollection = collection(db, 'lembretes');

export function adicionar(lembrete){
    return addDoc(lembretesCollection, lembrete);
}

export function ouvirLembretes(callback){
    return onSnapshot(lembretesCollection, snapshot => {
        const lembretes = snapshot.docs.map(doc => ({
            id : doc.id,
            ...doc.data()
        }));
        callback(lembretes);
    })
}

export function apagar(id){
    const lembreteDoc = doc(db, 'lembretes', id);
    return deleteDoc(lembreteDoc);
}

export function atualizar(id, lembrete){
    const lembreteDoc = doc(db, 'lembretes', id);
    return updateDoc(lembreteDoc, lembrete);
}