import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from src.config.database import Base, get_db
from src.models.models import Product, Category
from src.services.product_service import ProductService
from src.schemas.schemas import ProductCreate, ProductPurchaseRequest


@pytest.fixture
def db_session():
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()


@pytest.fixture
def sample_category(db_session):
    category = Category(name="Electronics", description="Electronic products")
    db_session.add(category)
    db_session.commit()
    db_session.refresh(category)
    return category


@pytest.fixture
def sample_product(db_session, sample_category):
    product = Product(
        name="Test Product",
        description="Test Description",
        available_quantity=10.0,
        price=99.99,
        category_id=sample_category.id
    )
    db_session.add(product)
    db_session.commit()
    db_session.refresh(product)
    return product


def test_create_product(db_session, sample_category):
    product_data = ProductCreate(
        name="New Product",
        description="New Description",
        available_quantity=5.0,
        price=49.99,
        category_id=sample_category.id
    )
    product = ProductService.create_product(db_session, product_data)
    assert product.id is not None
    assert product.name == "New Product"
    assert product.price == 49.99


def test_get_product_by_id(db_session, sample_product):
    product = ProductService.get_product_by_id(db_session, sample_product.id)
    assert product.id == sample_product.id
    assert product.name == sample_product.name


def test_get_product_not_found(db_session):
    with pytest.raises(ValueError):
        ProductService.get_product_by_id(db_session, 999)


def test_purchase_products(db_session, sample_product):
    purchase_requests = [
        ProductPurchaseRequest(product_id=sample_product.id, quantity=2.0)
    ]
    results = ProductService.purchase_products(db_session, purchase_requests)
    assert len(results) == 1
    assert results[0].quantity == 2.0
    
    # Verify inventory updated
    updated_product = db_session.query(Product).filter(Product.id == sample_product.id).first()
    assert updated_product.available_quantity == 8.0


def test_purchase_insufficient_stock(db_session, sample_product):
    purchase_requests = [
        ProductPurchaseRequest(product_id=sample_product.id, quantity=100.0)
    ]
    with pytest.raises(ValueError, match="Insufficient stock"):
        ProductService.purchase_products(db_session, purchase_requests)

