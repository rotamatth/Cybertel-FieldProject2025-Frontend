import { toastController } from "@ionic/vue";

export async function successToast(message: string){
    const toast = await toastController.create({
        message: message,
        duration: 3000,
        color: "success",
        position: "top",
        translucent: true,
        animated: true,
        buttons: [{ text: "OK", role: "cancel" }],
    });
    await toast.present();
}

export async function errorToast(message: string){
    const toast = await toastController.create({
        message: message,
        duration: 3000,
        color: "danger",
        position: "top",
        translucent: true,
        animated: true,
        buttons: [{ text: "OK", role: "cancel" }],
    });

    await toast.present();
}