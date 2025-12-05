const mongoose = require('mongoose');
/**
 * define el esquema para el modelo de producto
 * apliacar: responsabilidad unica
 * parte de la capa de modelo MVC
 */
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "el nombre del producto es obligatorio"],
        trim: true,
        minlength: [3, "el nombre debe tener al menos 3 caracteres"],
        maxlength: [100, "el nombre no debe exceder los 100 caracteres"]
    },
    descripcion: {
        type: String,
        required: [true, "la descripcion del producto es obligatoria"],
        trim: true,
        minlength: [20, "la descripcion debe tener al menos 10 caracteres"],
        maxlength: [500, "la descripcion no debe exceder los 1000 caracteres"]
    },
    price: {
        type: Number,
        required: [true, "el precio del producto es obligatorio"],
        min: [0, "el precio no puede ser negativo"]
    },
    category: {
        type: String,
        required: [true, "la categoria del producto es obligatoria"],
        
        enum: {
            values: ["Electrónica", "Ropa", "Hogar", "Juguetes", "Libros", "Otros"],
            message : "{VALUE} no es una categoria valida"
        }
    },
    stock: {
        type: Number,
        required: [true, "el stock del producto es obligatorio"],
        min: [0, "el stock no puede ser negativo"],
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, 
{
    timestamps: true, /* nos guarda automaticamente las fecha de cualquier registro o modificación */
    versionKey: false
});
/**
 * indice para mejorar las busquedas por nombre y categoria
 */ 
productSchema.index({ name: 1, category: 1, isActive: 1});

/**
 * mostrar el formato del precio
 */
productSchema.virtual('formattedPrice').get(function() {
    return `$${this.price.toFixed(2)}`;
});
/**
 * consultar existencia de un producto por nombre
 */
productSchema.method.isAvailable = function() {
    return this.isActive && this.stock > 0;
};
/**
 * consulta de productos activos */
productSchema.statics.ActiveProducts = function() {
    return this.find({ isActive: true });
};

/**
 * Middleware: pre
 */
productSchema.pre('save', function(next) {
    if (this.isModified('name')) {
        this.name = this.name.charAt(0).toUpperCase() + this.name.slice(1);
    }
    next();
});

/**
 * Json para control de datos cuando se devuelve */
productSchema.set('toJSON', {
    virtuals: true,
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        return ret;
    }
});
const Product = mongoose.model('Product', productSchema);

module.exports = Product;

