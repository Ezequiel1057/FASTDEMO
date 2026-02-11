import React, { useContext } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../context/CartContext';

const produtos = [
    { id: '1', nome: 'Teste WEB', preco: 360, imagem: 'https://sempreit.com.br/wp-content/uploads/2021/05/automacao-de-testes2.png' },
    { id: '2', nome: 'Teste Mobile', preco: 820, imagem: 'https://miro.medium.com/v2/resize:fit:1400/1*FBZyY_Rj52qCkH0CoTyuoQ.jpeg' },
    { id: '3', nome: 'Teste de Performance', preco: 790, imagem: 'https://miro.medium.com/v2/da:true/resize:fit:836/0*EHwlNHagYa3Ss3VT' },
    { id: '4', nome: 'Teste de API', preco: 320, imagem: 'https://media.licdn.com/dms/image/v2/D4E12AQH68iIpztIEeg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1698092087239?e=2147483647&v=beta&t=JWNiyAnhCe-2OQ6v_i11_6ZpEPciWTVAbPDGpI6iWS4' },
    { id: '5', nome: 'Teste de Segurança', preco: 950, imagem: 'https://blog.convisoappsec.com/wp-content/uploads/2015/09/86867-post-estendido-quais-os-principios-do-teste-de-seguranca-em-aplicativos.jpg' },
    { id: '6', nome: 'Teste de Usabilidade', preco: 680, imagem: 'https://www.mergo.com.br/wp-content/uploads/2022/01/image-2.jpeg' },
    { id: '7', nome: 'Teste de Integração', preco: 540, imagem: 'https://www.trilhadequalidade.com.br/content/images/size/w2000/2024/05/Portada--1-.jpg' },
    { id: '8', nome: 'Teste de Regressão', preco: 720, imagem: 'https://testingcompany.com.br/admin/plugins/images/imagem_post_161.jpg' },
    { id: '9', nome: 'Teste de Aceitação', preco: 880, imagem: 'https://eximia.co/wp-content/uploads/sites/2/2020/04/11296485-12b6-4427-83d6-d1558ab52c11.jpg' },
    { id: '10', nome: 'Teste de Load', preco: 1120, imagem: 'https://www.loadview-testing.com/wp-content/uploads/load-testing-types-scaled.jpeg' },
    { id: '11', nome: 'Teste de Stress', preco: 1250, imagem: 'https://blog.vericode.com.br/wp-content/uploads/2023/12/4886876-Vericode-Otimizacao_08_Capa_Blog.png' },
    { id: '12', nome: 'Teste de Compatibilidade', preco: 670, imagem: 'https://d1mcnsx8pzqfds.cloudfront.net/wp-content/uploads/2022/07/Unit-Testing--1024x684.jpeg' },
];

export default function ProductsScreen({ navigation }) {
    const { addToCart, cart } = useContext(CartContext);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Serviços</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
                    <View style={{ position: 'relative' }}>
                        <Ionicons name="cart-outline" size={28} color="#333" />
                        {(cart?.length || 0) > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{cart.length}</Text>
                            </View>
                        )}
                    </View>
                </TouchableOpacity>
            </View>

            <FlatList
                data={produtos}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={true}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.imagem }} style={styles.image} />
                        <Text style={styles.nome}>{item.nome}</Text>
                        <Text style={styles.preco}>R$ {item.preco}</Text>

                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() => addToCart(item)}
                        >
                            <Ionicons name="add-circle-outline" size={18} color="#fff" />
                            <Text style={styles.addButtonText}>Adicionar</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingTop: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    listContent: {
        paddingBottom: 20, // Adiciona espaço no final para melhor visualização
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#fff',
        width: '48%',
        borderRadius: 12,
        padding: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 120,
        borderRadius: 8,
        resizeMode: 'cover',
    },
    nome: {
        fontWeight: 'bold',
        marginTop: 8,
        fontSize: 14,
        textAlign: 'center',
    },
    preco: {
        color: '#E63946',
        fontWeight: '600',
        marginBottom: 8,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E63946',
        paddingVertical: 8,
        borderRadius: 8,
        justifyContent: 'center',
        width: '100%',
        marginTop: 4,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        marginLeft: 5,
    },
    badge: {
        position: 'absolute',
        top: -6,
        right: -10,
        backgroundColor: '#E63946',
        borderRadius: 10,
        paddingHorizontal: 5,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
    },
});