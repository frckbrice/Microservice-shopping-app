from sqlalchemy.orm import Session
from sqlalchemy import and_
from typing import List
from decimal import Decimal
from loguru import logger

from src.models.models import Product, Category
from src.schemas.schemas import ProductCreate, ProductUpdate, ProductPurchaseRequest, ProductPurchaseResponse


class ProductService:
    @staticmethod
    def create_product(db: Session, product_data: ProductCreate) -> Product:
        """Create a new product"""
        # Verify category exists
        category = db.query(Category).filter(Category.id == product_data.category_id).first()
        if not category:
            raise ValueError(f"Category with ID {product_data.category_id} not found")

        product = Product(
            name=product_data.name,
            description=product_data.description,
            available_quantity=product_data.available_quantity,
            price=product_data.price,
            category_id=product_data.category_id
        )
        db.add(product)
        db.commit()
        db.refresh(product)
        logger.info(f"Created product: {product.id} - {product.name}")
        return product

    @staticmethod
    def get_product_by_id(db: Session, product_id: int) -> Product:
        """Get product by ID"""
        product = db.query(Product).filter(Product.id == product_id).first()
        if not product:
            raise ValueError(f"Product with ID {product_id} not found")
        return product

    @staticmethod
    def get_all_products(db: Session, skip: int = 0, limit: int = 100) -> List[Product]:
        """Get all products with pagination"""
        return db.query(Product).offset(skip).limit(limit).all()

    @staticmethod
    def update_product(db: Session, product_id: int, product_data: ProductUpdate) -> Product:
        """Update product"""
        product = ProductService.get_product_by_id(db, product_id)
        
        if product_data.name is not None:
            product.name = product_data.name
        if product_data.description is not None:
            product.description = product_data.description
        if product_data.available_quantity is not None:
            product.available_quantity = product_data.available_quantity
        if product_data.price is not None:
            product.price = product_data.price
        if product_data.category_id is not None:
            category = db.query(Category).filter(Category.id == product_data.category_id).first()
            if not category:
                raise ValueError(f"Category with ID {product_data.category_id} not found")
            product.category_id = product_data.category_id

        db.commit()
        db.refresh(product)
        logger.info(f"Updated product: {product.id} - {product.name}")
        return product

    @staticmethod
    def delete_product(db: Session, product_id: int) -> None:
        """Delete product"""
        product = ProductService.get_product_by_id(db, product_id)
        db.delete(product)
        db.commit()
        logger.info(f"Deleted product: {product_id}")

    @staticmethod
    def purchase_products(db: Session, purchase_requests: List[ProductPurchaseRequest]) -> List[ProductPurchaseResponse]:
        """Purchase products and update inventory"""
        if not purchase_requests:
            raise ValueError("Purchase requests cannot be empty")

        # Get all product IDs
        product_ids = [req.product_id for req in purchase_requests]
        
        # Fetch products
        products = db.query(Product).filter(Product.id.in_(product_ids)).all()
        
        if len(products) != len(product_ids):
            found_ids = {p.id for p in products}
            missing_ids = set(product_ids) - found_ids
            raise ValueError(f"Products not found: {missing_ids}")

        # Create a map for quick lookup
        product_map = {p.id: p for p in products}
        purchase_map = {req.product_id: req for req in purchase_requests}

        # Validate and process purchases
        purchase_responses = []
        for product_id, product in product_map.items():
            purchase_req = purchase_map[product_id]
            
            if product.available_quantity < purchase_req.quantity:
                raise ValueError(
                    f"Insufficient stock for product {product_id}. "
                    f"Available: {product.available_quantity}, Requested: {purchase_req.quantity}"
                )

            # Update inventory
            product.available_quantity -= purchase_req.quantity
            total = Decimal(str(product.price)) * Decimal(str(purchase_req.quantity))

            purchase_responses.append(
                ProductPurchaseResponse(
                    product_id=product.id,
                    name=product.name,
                    quantity=purchase_req.quantity,
                    price=product.price,
                    total=total
                )
            )

        db.commit()
        logger.info(f"Processed purchase for {len(purchase_responses)} products")
        return purchase_responses

