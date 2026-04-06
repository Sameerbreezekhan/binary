
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    TextInput,
    FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import styles from '../Styles/home_style';

import Images from '../../Utils/Images';
import { Colors } from '../../helpers';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useSelector } from 'react-redux';

const Home = ({ navigation }) => {

    const [loading, setLoading] = useState(false);
    const [limit, setLimit] = useState(10);

    const [data, setData] = useState([]); // original data
    const [filteredData, setFilteredData] = useState([]); // search data
    const [search, setSearch] = useState("");

    const myCartItems = useSelector(state => state.cart);
    const existingCartItem = myCartItems.map(cartItem => cartItem.id);


    useEffect(() => {
        GetData();
    }, [limit]);

    const GetData = async () => {
        try {

            console.log("chlaaa", limit)
            const res = await fetch(`https://fakestoreapi.com/products?limit=${limit}`);
            const result = await res.json();
            if (result.length > 0) {
                console.log("result===", result.length)
                setData(result); // always store original data
            }
 } catch (error) {
            console.error(error);

        }
    };


    const handleSearch = (text) => {
        setSearch(text);

        if (text.trim() === "") {
            setFilteredData([]);
            return;
        }

        const filtered = data.filter(item =>
            item.title.toLowerCase().includes(text.toLowerCase())
        );

        setFilteredData(filtered);
    };

    const LoadMore = () => {
        console.log("Load more triggered");
        setLimit(prev => prev + 10);

    };


    const renderItem = ({ item }) => (
        <TouchableOpacity
            onPress={() => navigation.navigate('product_detail', { data: item })}
            style={[styles.box, styles.shadowProp]}
        >

            <Image source={{ uri: item.image }} style={styles.box_img} />

            <View style={{ flex: 1, marginHorizontal: wp("4%"), justifyContent: 'center' }}>
                <Text numberOfLines={2} style={styles.txt_pro}>{item.title}</Text>
                <Text style={styles.txt_pro2}>{item.category}</Text>

                <View style={styles.row}>
                    <Text style={styles.txt_pro2}>⭐ {item.rating.rate}</Text>

                    {existingCartItem.includes(item.id) && (
                        <TouchableOpacity onPress={() => navigation.navigate("cart")}>
                            <Text style={{ color: Colors.price }}>Go to Cart</Text>
                        </TouchableOpacity>
                    )}

                    <View style={styles.box_trans}>
                        <Text style={styles.txt_price}>${Math.round(item.price)}</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.Container}>


            <View style={styles.Header}>
                <View style={styles.row_header}>
                    <Image
                        source={Images.LOGO}
                        style={{ height: hp('20%'), width: wp('40%'), resizeMode: 'contain' }}
                    />

                    <View style={{ width: wp('60%') }}>
                        <Text style={styles.text_header}>
                            Hello, <Text style={styles.txt_name}>Sameer</Text>
                        </Text>
                    </View>
                </View>
            </View>

            <TextInput
                placeholder="Search product..."
                value={search}
                onChangeText={handleSearch}
                placeholderTextColor={"#000000"}
                style={{
                    borderWidth: 1,
                    margin: 10,
                    padding: 10,
                    borderRadius: 8,
                    color: "#000000"
                }}
            />

           
            <FlatList
                data={search.length > 0 ? filteredData : data}
                keyExtractor={(item) => item.id.toString()}

                ListEmptyComponent={() => (
                    <View style={{ alignItems: 'center', marginTop: 20 }}>
                        <Text>No Data Found</Text>
                    </View>
                )}

                renderItem={renderItem}

                onEndReached={LoadMore}
                onEndReachedThreshold={0.5}
            />


        </View>
    );
};

export default Home;