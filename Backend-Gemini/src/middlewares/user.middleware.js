const verifyUser = (req, res) => {
    const header =  req.headers.authorization

    if(!header){
         res.status(400).json({
            status: 'error',
            message: 'Unauthorised User!'
        });
    }

    const token = header.split(' ')[1]
    const tokenData = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (!tokenData) {
        res.status(400).json({
            status: 'error',
            message: 'Unauthorised User!'
        });
    }

    req.userId = tokenData.userId
    next();
}

export default verifyUser;