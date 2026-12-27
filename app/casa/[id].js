

import { Image, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { EstadoVazio, Tela } from '@/components/ui';
import { useCasas } from '@/data/CasasContext';
import { fonte, raio, useTema } from '@/theme';



export default function Detalhe() {
  const { id } = useLocalSearchParams();
  const { casas } = useCasas();
  const { cores } = useTema();
  const casa = casas.find((item) => item.id === Number(id));

  if (!casa) {
  return (
    <EstadoVazio
      icone="help-circle-outline"
      titulo="Casa não encontrada"
      mensagem="Volte para a lista e escolha outra casa."
    />
  );
}

  return (
    <Tela rolar comCabecalho>
  <Stack.Title>{casa.nome}</Stack.Title>
  {casa.foto ? (
    <Image source={{ uri: casa.foto }} style={estilos.foto} />
  ) : (
    <View style={[estilos.foto, estilos.semFoto, { backgroundColor: cores.borda }]}>
      <Ionicons name="paw" size={64} color={cores.textoSuave} />
    </View>
  )}
  <Text style={[estilos.nome, { color: cores.texto }]}>{casa.nome}</Text>
  <Text style={[estilos.descricao, { color: cores.textoSuave }]}>{casa.descricao}</Text>
</Tela>

    
  );
}


// no fim do arquivo
const estilos = StyleSheet.create({ 
    nome: { fontSize: fonte.titulo, fontWeight: 'bold' },
    foto: { width: '100%', height: 220, borderRadius: raio.md },
    semFoto: { alignItems: 'center', justifyContent: 'center' },
    descricao: { fontSize: fonte.corpo },


});
