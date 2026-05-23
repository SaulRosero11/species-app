import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import { onValue, ref } from "firebase/database";
import { ScreenProps } from "../navigation/typeNavigation";
import { detailStyles } from "../theme/appStyles";
import { Species } from "../types/species";
import { deleteSpecies } from "../services/speciesServices";
import { deleteSpeciesImage } from "../services/storageServices";
import { db } from "../services/firebaseConfig";

type Props = ScreenProps<"Detail">;

export const DetailScreen = ({ route, navigation }: Props) => {
  const { speciesId } = route.params;
  const [species, setSpecies] = useState<Species | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const speciesRef = ref(db, `species/${speciesId}`);
    const unsubscribe = onValue(speciesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setSpecies({ id: speciesId, ...data });
      }
      setLoading(false);
    });
    return unsubscribe;
  }, [speciesId]);

  const handleDelete = () => {
    Alert.alert(
      "Eliminar especie",
      `¿Deseas eliminar "${species?.commonName}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteSpecies(speciesId);
              if (species?.imageUrl) {
                await deleteSpeciesImage(speciesId);
              }
              navigation.goBack();
            } catch {
              Alert.alert("Error", "No se pudo eliminar la especie.");
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={detailStyles.center}>
        <ActivityIndicator size="large" color="#1a5c38" />
      </View>
    );
  }

  if (!species) {
    return (
      <View style={detailStyles.center}>
        <Text style={detailStyles.errorText}>No se encontró la especie.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={detailStyles.container}
      contentContainerStyle={detailStyles.content}
    >
      {species.imageUrl ? (
        <Image source={{ uri: species.imageUrl }} style={detailStyles.image} />
      ) : (
        <View style={[detailStyles.image, detailStyles.imagePlaceholder]}>
          <Text style={{ fontSize: 64 }}>🌿</Text>
        </View>
      )}

      <View style={detailStyles.dataCard}>
        <Text style={detailStyles.commonName}>{species.commonName}</Text>
        <Text style={detailStyles.scientificName}>{species.scientificName}</Text>

        <View style={detailStyles.divider} />

        <View style={detailStyles.field}>
          <Text style={detailStyles.fieldLabel}>Hábitat</Text>
          <Text style={detailStyles.fieldValue}>{species.habitat}</Text>
        </View>
      </View>

      <View style={detailStyles.actions}>
        <TouchableOpacity
          style={detailStyles.editBtn}
          onPress={() => navigation.navigate("Form", { speciesId })}
        >
          <Text style={detailStyles.editBtnText}>✏️ Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={detailStyles.deleteBtn} onPress={handleDelete}>
          <Text style={detailStyles.deleteBtnText}>🗑️ Eliminar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
