import { QueryClientProvider } from "@tanstack/react-query";
import { isLoading, useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Toast from "react-native-toast-message";
import LoadingPaging from "./Components/LoadingPaging";
import {
  useGetCurrentProfile,
  useGetCurrentUser,
} from "./_CustomHooks/Authentication";
import { scheduleNotificationHandler } from "./_lib/ProductsNotification";
import { queryClient } from "./_lib/queryClient";
import AddProduct from "./screens/AddProduct";
import ChangePassword from "./screens/ChangePassword";
import ConfigureProfile from "./screens/Configuration";
import ContactUs from "./screens/ContactUs";
import DealContacts from "./screens/ContactsDeals";
import ContactsReply from "./screens/ContactsReplies";
import EditAddress from "./screens/EditAddress";
import Home from "./screens/Home";
import PrivacyPolicy from "./screens/Privacy";
import Product from "./screens/Product";
import ReportScreen from "./screens/Report";
import Request from "./screens/Request";
import Search from "./screens/Search";
import SeeAllScreen from "./screens/SeeAllScreen";
import SettingsPage from "./screens/Settings";
import TermsAndConditions from "./screens/TermsAnd";
import { TouchableOpacity } from "react-native";
import Landing from "./screens/Landing";
import DealLanding from "./screens/DealLanding";

import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DeleteAccount from "./screens/DeleteMyAccount";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GlobalStyles } from "./Constants";
import HelpCenterPage from "./screens/Help";
import NotificationsPage from "./screens/Notifications";
import Profile from "./screens/Profile";
import EditProfile from "./screens/ProfileEditint";
import ViewReplies from "./screens/Replies";
import RespondToRequest from "./screens/Replying";
import { useGetAuthUserAndProfile } from "./_CustomHooks/Authentication";
import * as Notifications from "expo-notifications";
import * as SplashScreen from "expo-splash-screen";
import DealsRow from "./Components/ProfileDeals";
import ProformaRows from "./Components/ProfileProforma";
import ProfileRows from "./Components/ProfileRows";
import { registerAndSaveToken } from "./_lib/ProductsNotification";
import DealPage from "./screens/Deal";
import ForgotPassword from "./screens/ForgotPassword";
import Login from "./screens/Login";
import ProductContacts from "./screens/ProductContacts";
import SignUp from "./screens/SignUpPage";

import ConfirmEmail from "./screens/Confirmation";

import { createNavigationContainerRef } from "@react-navigation/native"; // for notifications pressing
import ErrorMessage from "./Components/ErrorMessage";
import { useCountMyUnreadNotifications } from "./_CustomHooks/NotificationServices";
import ChangeForgottenPassword from "./screens/ChangePasswordForgot";
import PasswordTokenPage from "./screens/PasswordTokenPage";
import DealContactsLanding from "./screens/ContactsDealsLanding";
import ProductLanding from "./screens/ProductLanding";
import ProductContactsLanding from "./Components/ProductcontactsLanding";
import SearchLanding from "./screens/searchLanding";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

SplashScreen.setOptions({ duration: 1000, fade: true });
const navigationRef = createNavigationContainerRef();
function Tabs() {
  const navigation = useNavigation();
  const {
    data: userTabs,
    isPending: isPendingUser,
    error: errorUserTabs,
    isLoading: isLoadingUser,
  } = useGetCurrentUser();
  const {
    isPendingNotifications,
    data: NotificationsNumber,
    error: errorNotification,
  } = useCountMyUnreadNotifications(userTabs?.id);

  return (
    <>
      <StatusBar style="light" backgroundColor="white" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,

          headerStyle: {
            backgroundColor: "black",
            borderBottomWidth: 1,
            borderBottomColor: "#222", // Subtle separator line under the header
          },

          // 3. Style the Title text directly (Color, Sizes, and your Custom Fonts)
          headerTitleStyle: {
            fontFamily: "Roboto-bold",
            fontSize: 22,
            color: "white",
          },

          // 4. Center the title text (true for iOS style, false for Android left-align)
          headerTitleAlign: "left",

          // 5. Add universal icons or buttons to the right side of EVERY header screen
          headerRight: () => (
            <View style={{ flexDirection: "row", paddingRight: 16 }}>
              <View>
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color="white"
                  style={{ marginRight: 14, position: "relative" }}
                  onPress={() => navigation.navigate("Notifications")}
                />
                {NotificationsNumber > 0 ? (
                  <Ionicons
                    name={"radio-button-on-outline"}
                    color={GlobalStyles.gold}
                    size={12}
                    style={{ position: "absolute", top: -2, right: 7 }}
                  />
                ) : null}
              </View>

              <Ionicons
                name="settings-outline"
                size={22}
                color="white"
                onPress={() => navigation.navigate("Settings")}
              />
            </View>
          ),
          headerLeft: () => (
            <View style={{ flexDirection: "row", paddingRight: 16 }}></View>
          ),

          // 6. Style your Bottom Tab Nav Bar values so the whole theme matches
          tabBarActiveTintColor: GlobalStyles.Primary_Yellow,
          tabBarInactiveTintColor: "gray",
          tabBarStyle: {
            backgroundColor: "black",
            borderTopColor: "#222",
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: true,

            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Search"
          component={Search}
          options={{
            headerShown: true,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="search" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Upload"
          component={AddProduct}
          options={{
            headerShown: true,
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="add-circle-outline"
                size={30}
                color={color}
                style={[
                  {
                    backgroundColor: GlobalStyles.Secondary_Yellow,
                    height: 30,
                    width: 30,
                    borderRadius: 999,
                  },
                ]}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Request"
          component={Request}
          options={{
            headerShown: true,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="folder" size={size} color={color} />
            ),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            headerShown: true,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}

function AppContent() {
  const [loaded, error] = useFonts({
    "Roboto-Light": require("./assets/fonts/Roboto-Light.ttf"),
    "Roboto-bold": require("./assets/fonts/Roboto-Bold.ttf"),
    "Roboto-semibold": require("./assets/fonts/Roboto-Medium.ttf"),
    "Roboto-regular": require("./assets/fonts/Roboto-Medium.ttf"),
    "Roboto-extrabold": require("./assets/fonts/Roboto-ExtraBold.ttf"),
    "Roboto-italic": require("./assets/fonts/Roboto-Italic.ttf"),
  });
  const [notification, setNotification] = useState(undefined);

  const {
    data: userProfile,
    error: errorUserProfile,
    isLoading: isLoadingUserProfile,
  } = useGetAuthUserAndProfile();

  useEffect(() => {
    if (userProfile?.user?.id) {
      scheduleNotificationHandler();
      registerAndSaveToken(userProfile?.user?.id);

      const responseListener =
        Notifications.addNotificationResponseReceivedListener((response) => {
          if (navigationRef.isReady()) {
            navigationRef.navigate("Notifications");
          }
        });

      const notificationListener =
        Notifications.addNotificationReceivedListener((notification) => {
          setNotification(notification);
        });
      return () => {
        notificationListener.remove();
        responseListener.remove();
      };
    }
  }, [userProfile?.user?.id]);

  if (!loaded || isLoadingUserProfile) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "black",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <LoadingPaging />
      </View>
    );
  }

  if (error || errorUserProfile) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "white",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {<ErrorMessage message={error?.message || errorUserProfile?.message} />}
      </View>
    );
  }

  if (!userProfile?.user) {
    return (
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name="K-Home"
            component={Landing}
            options={({ navigation }) => ({
              headerShown: true,
              headerStyle: { backgroundColor: "#000" },
              headerTintColor: "#fff", // title and back arrow color
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate("login")}
                  style={{
                    backgroundColor: GlobalStyles.gold,
                    marginRight: 6,
                    paddingHorizontal: 16,
                    paddingVertical: 6,
                    borderRadius: 6,
                  }}
                >
                  <Text
                    style={{
                      backgroundColor: GlobalStyles.gold,
                      fontWeight: "600",
                    }}
                  >
                    Login
                  </Text>
                </TouchableOpacity>
              ),
            })}
          />

          <Stack.Screen
            name="K-Deal"
            component={DealLanding}
            options={{
              headerShown: true,
              headerTintColor: "#000", // back button and title color
            }}
          />
          <Stack.Screen
            name="K-Product"
            component={ProductLanding}
            options={{
              headerShown: true,
              headerTintColor: "#000", // back button and title color
            }}
          />
          <Stack.Screen
            name="K-Product Contacts"
            component={ProductContactsLanding}
            options={{
              headerShown: true,
              headerTintColor: "#000", // back button and title color
            }}
          />
          <Stack.Screen
            name="K-Search"
            component={SearchLanding}
            options={({ navigation }) => ({
              headerShown: true,
              headerStyle: { backgroundColor: "#000" },
              headerTintColor: "#fff", // title and back arrow color
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate("login")}
                  style={{
                    backgroundColor: GlobalStyles.gold,
                    marginRight: 6,
                    paddingHorizontal: 16,
                    paddingVertical: 6,
                    borderRadius: 6,
                  }}
                >
                  <Text
                    style={{
                      backgroundColor: GlobalStyles.gold,
                      fontWeight: "600",
                    }}
                  >
                    Login
                  </Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="K-deal Contacts"
            component={DealContactsLanding}
            options={{
              headerShown: true,
              headerTintColor: "#000", // back button and title color
            }}
          />

          <Stack.Screen
            name="forgot"
            component={ForgotPassword}
            options={{
              headerShown: true,
              title: "Reset your Password",
              headerTintColor: "white",
              headerStyle: { backgroundColor: "black" },
            }}
          />
          <Stack.Screen
            name="login"
            component={Login}
            options={{
              headerShown: true,
              headerTintColor: "#000", // back button and title color
            }}
          />
          <Stack.Screen
            name="signUp"
            component={SignUp}
            options={{
              headerShown: true,
              title: "Sign up",
              headerTintColor: "white",
              headerStyle: { backgroundColor: "black" },
            }}
          />
          <Stack.Screen
            name="Confirm"
            component={ConfirmEmail}
            options={{
              headerShown: true,
              title: "Confirm Email",
              headerTintColor: "white",
              headerStyle: { backgroundColor: "black" },
            }}
          />
          <Stack.Screen
            name="PasswordTokenPage"
            component={PasswordTokenPage}
            options={{
              headerShown: true,
            }}
          />
          <Stack.Screen
            name="ChangeForgottenPassword"
            component={ChangeForgottenPassword}
            options={{
              headerStyle: {
                backgroundColor: GlobalStyles.Black,
              },
              headerTintColor: "#fff", // back button and title color
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  if (!userProfile?.profile && !isLoadingUserProfile) {
    return (
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name="Configuration"
            component={ConfigureProfile}
            options={{
              headerShown: false,
              headerTintColor: "#fff", // back button and title color
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={Tabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SeeAllScreen"
          component={SeeAllScreen}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Replies"
          component={ViewReplies}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Respond"
          component={RespondToRequest}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Product"
          component={Product}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Deal"
          component={DealPage}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="DealsContacts"
          component={DealContacts}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Product Contacts"
          component={ProductContacts}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="My Products"
          component={ProfileRows}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="My Deals"
          component={DealsRow}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="My Responses"
          component={ProformaRows}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />

        <Stack.Screen
          name="Reply Contacts"
          component={ContactsReply}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Notifications"
          component={NotificationsPage}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsPage}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Help"
          component={HelpCenterPage}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="EditProfile"
          component={EditProfile}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Report"
          component={ReportScreen}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="EditAddress"
          component={EditAddress}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="TermsAndConditions"
          component={TermsAndConditions}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="Privacy"
          component={PrivacyPolicy}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="deleteAccount"
          component={DeleteAccount}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
        <Stack.Screen
          name="ContactUs"
          component={ContactUs}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />

        <Stack.Screen
          name="ChangePassword"
          component={ChangePassword}
          options={{
            headerStyle: {
              backgroundColor: GlobalStyles.Black,
            },
            headerTintColor: "#fff", // back button and title color
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />

      <Toast topOffset={60} />
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    height: "100%",

    minWidth: "100%",
    fontFamily: "Roboto",
  },

  mainTitle: {
    fontFamily: "Roboto-Extrabold",
    fontSize: 35,
    textAlign: "center",
  },
  PageHeaderTitle: {
    fontFamily: "Roboto-Extrabold",
    fontSize: 25,
    textAlign: "center",
  },
  Views: {
    marginVertical: 12,
  },
  icon: {
    marginHorizontal: 8,
  },
  smallT: {
    fontFamily: "Roboto-regular",
    fontSize: 12,
  },
  smallMVertical: {
    marginVertical: 8,
  },
  largeMTop: {
    marginTop: 50,
  },
  smallMTop: {
    marginTop: 8,
  },
  label: {
    borderWidth: 2,
  },
  Roboto: {
    fontFamily: "Roboto-Light",
    fontSize: 16,
  },
  bold: {
    fontFamily: "Roboto-semibold",
    fontWeight: 700,
  },
  graph: {
    alignSelf: "center",
    marginTop: 50,
    alignItems: "center",
    flexDirection: "column",
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  column: {
    flexDirection: "column",
    justifyContent: "space-evenly",
    gap: 8,
  },
  whiteT: {
    color: "white",
  },
  greyT: {
    color: GlobalStyles.Primary_Grey,
  },
  greenT: {
    color: GlobalStyles.Primary_Green,
  },
  smallText: {
    fontSize: 10,
    fontFamily: "Roboto-Light",
  },
  whiteText: {
    color: GlobalStyles.Primary_Grey,
  },
  yellowBg: {
    backgroundColor: GlobalStyles.Primary_Yellow,
  },
  blackBg: {
    backgroundColor: GlobalStyles.Black,
  },
  cards: {
    alignSelf: "flex-end",
    flexDirection: "row",
    margin: 8,
    paddingRight: 4,

    width: "70%",
  },
  rowItem: {
    flexDirection: "column",
    width: "45%",
    paddingHorizontal: 4,
    alignItems: "flex-start",
    padding: 4,
  },
  revealImage: {
    height: 200,

    marginBottom: 16,
  },

  headerCard: {
    margin: 6,
    borderWidth: 1,

    backgroundColor: GlobalStyles.Primary_Grey,
  },
  rowView: {
    flexDirection: "row",
    width: "100%",
    gap: 2,
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },

  sectionImage: {
    width: 110,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },

  sectionText: {
    flex: 1,
    marginBottom: 4,
  },
  headerTitle: {
    fontFamily: "Roboto-semibold",
    fontSize: 18,
    paddingBottom: 4,
  },
  sectionTitle: {
    fontFamily: "Roboto-Extrabold",
    fontSize: 22,

    marginBottom: 8,
  },

  bigText: {
    fontSize: 20,
    fontFamily: "Roboto-Light",
    marginRight: 20,
  },
  paragraph: {
    fontFamily: "Roboto-Light",
    fontSize: 16,
    lineHeight: 16,
  },
  button: {
    alignSelf: "start",
    paddingHorizontal: 8,
    marginVertical: 10,
    borderRadius: 4,
  },

  bordeR: {
    borderRadius: 6,
    overflow: "hidden",
  },
  paddingSm: {
    padding: 4,
  },
  paddingLg: {
    padding: 8,
  },
  button: {
    backgroundColor: GlobalStyles.Primary_Green,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
});
