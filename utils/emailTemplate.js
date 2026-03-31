const signUpTemplate =()=>{
    `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Picker App</title>

    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f5f5f5;
            text-align: center;
        }

        .container {
            padding: 20px;
        }

        .image {
            width: 100%;
            max-width: 300px;
            margin: 20px auto;
        }

        h1 {
            font-size: 24px;
            margin-top: 20px;
        }

        p {
            color: #555;
            font-size: 14px;
            line-height: 1.5;
            padding: 0 10px;
        }

        .btn {
            width: 90%;
            max-width: 350px;
            padding: 15px;
            margin: 15px auto;
            border-radius: 30px;
            font-size: 16px;
            cursor: pointer;
            display: block;
        }

        .btn-primary {
            background: #ff7a3d;
            color: white;
            border: none;
        }

        .btn-outline {
            background: transparent;
            color: black;
            border: 2px solid #ff7a3d;
        }

        .login-text {
            margin-top: 10px;
            font-size: 14px;
        }

        .login-text a {
            color: #ff7a3d;
            text-decoration: none;
            font-weight: bold;
        }
    </style>
</head>

<body>

<div class="container">

    <!-- Image -->
    <img src="your-image.png" alt="Login Illustration" class="image">

    <!-- Text -->
    <h1>Welcome to Picker</h1>

    <p>
        Your go-to app for discovering delicious meals from your favorite nearby restaurants.
        Order with ease and enjoy fast delivery to your doorstep.
    </p>

    <!-- Buttons -->
    <button class="btn btn-primary">Sign Up</button>
    <button class="btn btn-outline">Continue as Guest</button>

    <!-- Login -->
    <div class="login-text">
        Got an account? <a href="#">Log in</a>
    </div>

</div>

</body>
</html>
    `
}