"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200

@api.route("/signup", methods=["POST"])
def signup():
    body = request.get_json(silent=True)

    if body is None:
        return jsonify({"message": "El cuerpo debe ser JSON"}), 400

    email = body.get("email", "").strip().lower()
    password = body.get("password", "")

    if not email or not password:
        return jsonify({
            "message": "El correo y la contraseña son obligatorios"
        }), 400

    existing_user = User.query.filter_by(email=email).first()

    if existing_user:
        return jsonify({
            "message": "Ya existe un usuario con ese correo"
        }), 409

    hashed_password = generate_password_hash(password)

    new_user = User(
        email=email,
        password=hashed_password,
        is_active=True
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        "message": "Usuario creado correctamente",
        "user": new_user.serialize()
    }), 201

@api.route("/login", methods=["POST"])
def login():
    body = request.get_json(silent=True)

    if body is None:
        return jsonify({"message": "El cuerpo debe ser JSON"}), 400

    email = body.get("email", "").strip().lower()
    password = body.get("password", "")

    if not email or not password:
        return jsonify({
            "message": "El correo y la contraseña son obligatorios"
        }), 400

    user = User.query.filter_by(email=email).first()

    if user is None or not check_password_hash(user.password, password):
        return jsonify({
            "message": "Correo o contraseña incorrectos"
        }), 401

    if not user.is_active:
        return jsonify({
            "message": "La cuenta está desactivada"
        }), 403

    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        "message": "Inicio de sesión correcto",
        "token": access_token,
        "user": user.serialize()
    }), 200

@api.route("/private", methods=["GET"])
@jwt_required()
def private():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))

    if user is None:
        return jsonify({
            "message": "Usuario no encontrado"
        }), 404

    if not user.is_active:
        return jsonify({
            "message": "La cuenta está desactivada"
        }), 403

    return jsonify({
        "message": "Acceso autorizado",
        "user": user.serialize()
    }), 200