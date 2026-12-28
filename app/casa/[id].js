

import { Image, StyleSheet, Text, View } from 'react-native';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Cartao, EstadoVazio, LinhaInfo, Tela } from '@/components/ui';
import { useCasas } from '@/data/CasasContext';
import { fonte, raio, useTema } from '@/theme';



export default function Detalhe() {
  const { id } = useLocalSearchParams();
  const { casas } = useCasas();
  const { cores } = useTema();
  const casa = casas.find((item) => item.id === Number(id));


  const vagasLivres = casa ? casa.capacidade - casa.ocupacao : 0;

const outrasCasas = casa
  ? casas.filter(
      (outraCasa) =>
        outraCasa.cidade === casa.cidade &&
        outraCasa.id !== casa.id
    )
  : [];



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


  <Cartao titulo="Vagas e visitas">
  <LinhaInfo icone="paw-outline" texto={`Aceita: ${casa.aceita}`} />
  <LinhaInfo icone="paw-outline" texto={`${vagasLivres} vagas de ${casa.capacidade}`} />
  <LinhaInfo icone="calendar-outline" texto={casa.visitas} />
</Cartao>

<Cartao titulo="Endereço e contato">
  <LinhaInfo icone="location-outline" texto={casa.endereco} />
  <LinhaInfo icone="location-outline" texto={`${casa.bairro}, ${casa.cidade}`} />
  <LinhaInfo icone="person-outline" texto={casa.responsavel} />
  <LinhaInfo icone="call-outline" texto={casa.telefone} />
</Cartao>

<Cartao titulo={`Outras casas em ${casa.cidade}`}>
  {outrasCasas.map((outraCasa) => (
    <Link key={outraCasa.id} href={`/casa/${outraCasa.id}`}>
      {outraCasa.nome}
    </Link>
  ))}
</Cartao>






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
