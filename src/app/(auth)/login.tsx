import {KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {colors} from "@/theme/colors";
import {DingoLogo} from "@/components/DingoLogo";
import {Link} from "expo-router";
import {useState} from 'react';
import {useAuth} from "@/contexts/AuthContext";
import {authService} from "@/services/authService";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const {signIn} = useAuth();
    // attention à l'ordre
    const isEmailValid = EMAIL_REGEX.test(email.trim());
    const isDisabled = !isEmailValid || loading;

    async function sendLink() {
        if (isDisabled) {
            return;
        }
        setLoading(true);
        try {
            await authService.requestMagicLink(email.trim());
            signIn();
        } finally {
            setLoading(false);
        }
        console.log('Envoi du lien à :', email);
    }

    return (
        <KeyboardAvoidingView
            style={{flex: 1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.screen}>
                <View style={styles.square}/>
                {/* Titre */}
                <View style={styles.header}>
                    <View style={styles.brand}>
                        <DingoLogo size={64}/>
                        <Text style={styles.logo}>DINGO</Text>
                    </View>
                    <Text style={styles.tagline}>Le championnat de running de ta région</Text>
                </View>

                {/* Slogan */}
                <View style={styles.slogan}>
                    <Text style={styles.sloganText}>
                        3 MOIS.{'\n'}12 CHALLENGES.{'\n'}
                        <Text style={styles.sloganAccent}>UNE FINALE.</Text>
                    </Text>
                </View>
                <View style={styles.form}>
                    <Text style={styles.label}>Adresse e-mail</Text>
                    <TextInput
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="toi@exemple.be"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                    <Pressable style={[styles.button, isDisabled && styles.buttonDisabled]}
                               onPress={sendLink}
                               disabled={isDisabled}>
                        <Text style={styles.buttonText}>Recevoir mon lien de connexion</Text>
                    </Pressable>
                    <Text style={styles.noPassword}>Pas de mot de passe : on t'envoie un lien par e-mail, tu cliques, tu
                        es connecté.</Text>
                    <Link href="/register" style={styles.link}>
                        Pas encore de compte ? Créer un compte</Link>
                </View>
            </View>
        </KeyboardAvoidingView>

    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 72,
        paddingHorizontal: 28,
        paddingBottom: 72,
        overflow: 'hidden',
    },
    square: {
        position: 'absolute',
        top: -140,
        right: -160,
        width: 420,
        height: 420,
        backgroundColor: colors.primary,
        opacity: 0.9,
        transform: [{rotate: '18deg'}],
    },
    header: {
        gap: 6,
    },
    brand: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logo: {
        color: colors.text,
        fontSize: 72,
        fontWeight: '900',
        fontStyle: 'italic',
        letterSpacing: -1,
        lineHeight: 72,
    },
    slogan: {
        marginTop: 56,
    },
    sloganText: {
        color: colors.text,
        fontSize: 40,
        fontWeight: '900',
        fontStyle: 'italic',
        lineHeight: 38,
    },
    sloganAccent: {
        color: colors.primary,
    },
    tagline: {
        color: colors.textSoft,
        fontSize: 16,
        fontWeight: '500',
    },
    form: {
        marginTop: 'auto',
        gap: 8,
    },
    label: {
        color: colors.textMuted,
        fontSize: 13,
        fontWeight: '600',
    },
    input: {
        height: 50,
        paddingHorizontal: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.card,
        color: colors.text,
        fontSize: 16,
    },
    button: {
        height: 50,
        borderRadius: 10,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: colors.onPrimary,
        fontSize: 16,
        fontWeight: '700',
    },
    noPassword: {
        margin: 0,
        fontSize: 12,
        color: colors.textMuted,
    },
    link: {
        color: colors.text,
        fontWeight: '700',
        alignSelf: 'center',
    },
    buttonDisabled: {
        opacity: 0.5
    }
});