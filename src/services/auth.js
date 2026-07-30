const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";

export function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

export function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(username, email, password) {

    const users = getUsers();

    const userExists = users.find(
        user =>
            user.email.toLowerCase() === email.toLowerCase()
    );

    if (userExists) {
        return {
            success: false,
            message: "Email already exists."
        };
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        myPC: null
    };

    users.push(newUser);

    saveUsers(users);

    return {
        success: true,
        message: "Registration successful."
    };
}

export function loginUser(email, password) {

    const users = getUsers();

    const user = users.find(
        user =>
            user.email.toLowerCase() === email.toLowerCase() &&
            user.password === password
    );

    if (!user) {

        return {
            success: false,
            message: "Invalid email or password."
        };

    }

    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(user)
    );

    return {
        success: true,
        user
    };
}

export function logoutUser() {

    localStorage.removeItem(CURRENT_USER_KEY);

}

export function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem(CURRENT_USER_KEY)
    );

}