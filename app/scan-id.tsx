import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef } from "react";
import { Button, Linking, Text, View } from "react-native";

export default function ScanIdScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const scanned = useRef(false);

    if (!permission) return <Text>Checking camera permission...</Text>;

    if (!permission.granted) {
        return (
            <View>
                <Text>Allow camera access to scan a Student ID.</Text>
                {permission.canAskAgain ? (
                    <Button title="Allow Camera" onPress={() => requestPermission()} />
                ) : (
                    <Button title="Open Settings" onPress={() => Linking.openSettings()} />
                )}
                <Button title="Back" onPress={() => router.back()} />
            </View>
        );
    }

    return (
        <CameraView
            style={{ flex: 1 }}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            onBarcodeScanned={({ data }) => {
                if (scanned.current || !/^\d{2}-\d{5}-\d$/.test(data)) return;

                scanned.current = true;
                router.dismissTo({
                    pathname: "/(tabs)/add-student",
                    params: { scannedId: data },
                });
            }}
        />
    );
}
