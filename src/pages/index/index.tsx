import { View, Text, Image, Button } from "@tarojs/components";
import "./index.scss";

const pets = [
  { id: 1, name: "Lucky", type: "金毛", owner: "小王", image: "", likes: 42 },
  { id: 2, name: "咪咪", type: "英短", owner: "小李", image: "", likes: 38 },
  { id: 3, name: "豆豆", type: "柯基", owner: "小张", image: "", likes: 55 },
  { id: 4, name: "皮皮", type: "布偶", owner: "小陈", image: "", likes: 31 },
];

export default function PetPage() {
  return (
    <View className="pet-page">
      <View className="header">
        <Text className="title">宠物圈</Text>
        <Button className="post-btn">发布</Button>
      </View>
      {pets.map(pet => (
        <View key={pet.id} className="pet-card">
          <View className="pet-avatar">
            <Text className="avatar-placeholder">{pet.name[0]}</Text>
          </View>
          <View className="pet-info">
            <Text className="pet-name">{pet.name}</Text>
            <Text className="pet-type">{pet.type} · {pet.owner}</Text>
          </View>
          <View className="pet-likes">
            <Text className="heart">♥</Text>
            <Text>{pet.likes}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
