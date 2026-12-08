import {ActivityIndicator, Pressable, StyleSheet, Text, View} from "react-native";
import {colors} from "@/theme/colors";

export type ButtonDisplayType = "normal" | "outline";
export type ButtonColor = "primary" | "secondary";

// Table mapping color
const TONES: Record<ButtonColor, { main: string; on: string }> = {
    primary: {main: colors.primary, on: colors.onPrimary},
    secondary: {main: colors.textMuted, on: colors.background},
};

interface AppButtonProps {
    title: string;
    onPress: () => void;
    loading?: boolean;
    loadingText?: string; // texte affiché pendant le chargement (sinon : title)
    disabled?: boolean;
    displayType?: ButtonDisplayType;
    color?: ButtonColor;
}

export function AppButton(props: AppButtonProps) {
    const displayType = props.displayType ?? "normal"
    const color = props.color ?? "primary"

    // Le style dépend de la forme (displayType) et de la couleur (color)
    const tone = TONES[color];
    const isOutline = displayType === "outline";

    const containerStyle = isOutline
        ? {backgroundColor: 'transparent', borderWidth: 1.5, borderColor: tone.main}
        : {backgroundColor: tone.main};

    const textColor = isOutline ? tone.main : tone.on;

    // Un bouton en chargement ne doit pas pouvoir être cliqué une seconde fois
    const isDisabled = props.disabled || props.loading;

    // Pendant le chargement, on affiche loadingText s'il est fourni
    const label = props.loading && props.loadingText ? props.loadingText : props.title;

    return (
        <Pressable
            style={({pressed}) => [
                styles.button,
                containerStyle,
                pressed && styles.buttonPressed,
                isDisabled && styles.buttonDisabled,
            ]}
            disabled={isDisabled}
            onPress={props.onPress}
            accessibilityRole="button"
            accessibilityState={{disabled: isDisabled, busy: props.loading}}
        >
            <View style={styles.content}>
                {props.loading && <ActivityIndicator color={textColor}/>}
                <Text style={[styles.text, {color: textColor}]}>{label}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 50,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    text: {
        fontSize: 16,
        fontWeight: '700',
    },
    buttonPressed: {
        opacity: 0.7,
        transform: [{scale: 0.98}],
    },
    buttonDisabled: {
        opacity: 0.5
    }
});