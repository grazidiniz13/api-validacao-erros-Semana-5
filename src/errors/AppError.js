export class AppError extends Error {
  constructor(message, statusCode = 400, errorCode = "BUSINESS_ERROR", details = []) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
  }
}

export class UserAlreadyExistsError extends AppError {
  constructor(message = "Já existe um usuário cadastrado com este e-mail.") {
    super(message, 409, "USER_ALREADY_EXISTS", []);
  }
}

export class InsufficientFundsError extends AppError {
  constructor(message = "Saldo insuficiente para concluir a operação.") {
    super(message, 422, "INSUFFICIENT_FUNDS", []);
  }
}