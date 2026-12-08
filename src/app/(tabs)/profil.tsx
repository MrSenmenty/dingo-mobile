import {useAuth} from "@/contexts/AuthContext";
import {AppButton} from "@/components/common";

export default function ProfilScreen() {
    const {signOut} = useAuth();

    function logout() {
        signOut();
    }
    return <AppButton title="Me déconnecter"
                      displayType={"outline"}
                      onPress={logout}/>
}
