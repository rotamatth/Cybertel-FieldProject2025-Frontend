# Cybertel, Field Project 202, Frontend

This repository is for storing the code related to the 
frontend application of the SA-5 field project at [CyberTell](https://www.cybertelgroup.com/).

The related backend application is currently on another repository: [see backend code](https://github.com/rotamatth/Cybertel-FieldProject2025-Backend).

The creators of the full application are:
- [Mattias Rota](https://github.com/rotamatth)
- [Alessandra Sasanelli](https://github.com/Alessandra-Sasanelli)


## Technologies

The frontend application is currently developed using:
- Ionic '7.2.1', to access ready-to-use components
- Capacitor '7.4.3', which comes together with ionic. It provides plugins and a CLI for it to be possible to compile the project for android (ios is currently left apart).
- VueJs '3.3.0', frontend library used together with Ionic.
- Keycloak OpenId provider, which is used both for frontend authorization and authentication, and on backend for authentication only ([see backend documentation](https://github.com/rotamatth/Cybertel-FieldProject2025-Backend?tab=readme-ov-file#cybertel-fieldproject2025-backend)).


## Starting frontend application locally: what to know

### Preparing environment

Before hopping to clone the repo, you must first install the following tools

#### Install Android Studio

Following the [official andoid studio guide](https://developer.android.com/studio), download the andoid studio ide, with which you will be able to test the frontend application for andoird.

##### Connecting devices for debugging
You should [create a new emulated device](https://developer.android.com/studio/run/managing-avds) or try to connect an android device to the IDE vis usb or through [wifi pairing](https://developer.android.com/tools/adb#connect-to-a-device-over-wi-fi).

#### Development Only - Local keycloak client for authentication

For development only, you should start a local keycloak client, following their [official keycloak guide](https://www.keycloak.org/getting-started/getting-started-zip).

Pay attention that, there are several ways in which you can start the keycloak application:
1. you can just use the plain `bin\kc.bat start-dev` command
2. or, you can specify some flags to obtain specific results, for example, expose the application on your LAN IP

Depending on weather you will want to debug the application on a physical device or through an emulated one, you should pay attention to how you start the keycloak application for local development. Anyway, we suggest that you use the emulated device unless you want to test something really specific. 

Now that you understand this, you can start the application in one of the following ways:
- emulated device debugging: `bin\kc.bat start-dev`
- physical device debugging: `bin\kc.bat start-dev --http-host=YOUR_MACHINE_LAN_IP` (for this to work, make sure that you don't have any firewall rules that could be blocking connections)

Follow their full guide and start the application, create a new realm and client. For the client, on the page `login settings`, set:
- `Valid redirect URIs` to `frontend-application://frontend-application.com/*`
- `Web origins` to `http://localhost`

Add also a non admin user to the created realm so that you can login to the application with that account.

#### Installing Ionic CLI

Download the Ionic CLI onto your machine. You can follow the [official Ionic guide](https://ionicframework.com/docs/intro/cli) to do that. You don't need to create a new application from scratch since we will open the already created project on the repo


### Cloning the repo and executing code

You can now clone the repo, and move to the folder `frontend-application`, which you can open in any IDE you prefer. We suggest using `Visual Studio Code`, which we used for the development of the frontend. 

Make sure to be on branch `main` before doing any of the following steps

Next step, is creating the `.env` file.

#### Create environment variables

In the directory `frontend-application`, create a new file named: `.env.local`.

Inside of it, add these fields:
```
VITE_KEYCLOAK_URL='url-of-the-keycloak-application'
VITE_BACKEND_URL='url-of-the-backend-application'
VITE_KEYCLOAK_REALM='keycloak-realm-name'
VITE_CLIENT_ID='keycloak-client-id'
```

#### Starting the application

Now you are all set to go. 
1. On a new shell cd into `frontend-application`
2. You should see a folder called `andoid`, if no folder is present, go to section [compiling code for android](#oops-no-android-folder-what-to-do)
3. Run `ionic cap copy`
4. Run `ionic cap open android`
5. The android studio application should open
6. I assume you have already either created a new emulated device or connected to a physical one. If not, go back to [connecting devices for debugging](#connecting-devices-for-debugging) and after, follow the guide on [how to start keycloak](#development-only---local-keycloak-client-for-authentication) to see if your setup is correct. If you have by any chance restarted keycloak on a new IP address, please, go back to update your `.env.local` file with the new keycloak url and go back to step 3.
7. You can now finally click the `Run` button in the IDE. 
8. The application should get launched on the choosen device and should show as first page the login page.


##### Oops, no android folder? What to do!

If by any chance the android folder got deleted, to have the application fully functioning, you should follow these steps:
1. cd into `frontend-application` folder
2. run the command `ionic cap add android`; this command will generate the android folder for us
3. run the command `ionic cap open android`; this command will open the android folder on Android Studio for us
4. inside, open the `AndroidManifest.xml` file, which is located at `/app/manifests`
5. add the following element to it after the first `<activity></activity>` element:
```
<activity
    android:name="net.openid.appauth.RedirectUriReceiverActivity"
    android:exported="true">
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.DEFAULT" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data
            android:scheme="${appAuthRedirectScheme}"
            android:host="frontend-application.com" />
    </intent-filter>
</activity>
```
6. add also the localization permissions after the last `<uses-permission></uses-permission>` element
```
<!-- Geolocation Plugin -->
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-feature android:name="android.hardware.location.gps" />
```
7. now, open the `build.gradle` file for the 'Module app' inside the `Gradle Scripts` folder.
8. add this line to it `manifestPlaceholders = [ appAuthRedirectScheme: "frontend-application" ]` right inside the `defaultConfig{}` object.

You can now reload the gradle project with no errors