from pydantic import BaseModel, Field, validator
from typing import Optional
from decimal import Decimal


class CategoryBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None


class CategoryCreate(CategoryBase):
    pass


class CategoryResponse(CategoryBase):
    id: int

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    available_quantity: float = Field(..., gt=0)
    price: Decimal = Field(..., gt=0)
    category_id: int = Field(..., gt=0)


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    available_quantity: Optional[float] = Field(None, gt=0)
    price: Optional[Decimal] = Field(None, gt=0)
    category_id: Optional[int] = Field(None, gt=0)


class ProductResponse(ProductBase):
    id: int
    category: Optional[CategoryResponse] = None

    class Config:
        from_attributes = True


class ProductPurchaseRequest(BaseModel):
    product_id: int = Field(..., gt=0)
    quantity: float = Field(..., gt=0)

    @validator('quantity')
    def validate_quantity(cls, v):
        if v <= 0:
            raise ValueError('Quantity must be positive')
        return v


class ProductPurchaseResponse(BaseModel):
    product_id: int
    name: str
    quantity: float
    price: Decimal
    total: Decimal

    class Config:
        from_attributes = True

