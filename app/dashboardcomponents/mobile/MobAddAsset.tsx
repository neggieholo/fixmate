"use client";

import React, { useState } from "react";
import AssetCategoryList from "../AssetCategoryList";
import SubcategoryList from "../AssetSubcategoryList";
import AssetTypeList from "../AssetTypeList";
import AddAssetDetailsForm from "../AddAssetDetailsForm";

interface Subcategory {
  id: number;
  name: string;
}

interface AssetType {
  id?: number ; // optional for custom types if needed
  name: string;
}

const MobileAddAsset: React.FC = () => {
    const [formData, setFormData] = useState({
              name: "",
              category: { id: 0, name: "" }, 
              subcategory: { id: 0, name: "" } as Subcategory,
              assetType: { id: 0, name: "" } as AssetType,
              manufacturer: "",
              model: "",
              serial_number: "",
              location: "",
              purchase_date: "",
              warranty_expiry: "",
              status: "active",
              notes: "",
          });
    
    const handleCategorySelect = (category: { id: number; name: string }) => {
    setFormData((prev) => ({
        ...prev,
        category: { id: category.id, name: category.name },
    }));
    };

    const handleSubcategorySelect = (sub: Subcategory) => {
    setFormData((prev) => ({
      ...prev,
      subcategory: sub,
    }));
    };

    const handleAssetTypeSelect = (assetType: AssetType) => {
    setFormData((prev) => ({
      ...prev,
      assetType: assetType,
    }));
    };

    return (
        <div className="w-full h-full flex flex-col">
            {formData.category?.id == 0 && <div className="w-full h-full overflow-hidden flex-1 flex justify-start">
                <AssetCategoryList selectedCategory={formData.category} onSelectCategory={handleCategorySelect}/>
            </div>}
            {(formData.category?.id !== 0 && !formData.subcategory?.name) && (
            <SubcategoryList categoryId={formData.category.id} onBack={() => {handleCategorySelect({ id: 0, name: "" });handleSubcategorySelect({ id: 0, name: "" })}} onSelectSubcategory={handleSubcategorySelect} selectedSubcategory={formData.subcategory}/>
            )}
            {(formData.subcategory?.name && !formData.assetType?.name) && (
            <AssetTypeList subcategoryId={formData.subcategory.id ?? 0} onBack={() => {handleAssetTypeSelect({ id: 0, name: "" });handleSubcategorySelect({ id: 0, name: "" })}} onSelectAssetType={handleAssetTypeSelect} selectedAssetType={formData.assetType}/>
            )}
            {formData.assetType?.name &&
            (<AddAssetDetailsForm category={formData.category} subcategory={formData.subcategory} assetType={formData.assetType} onBack={() => {handleAssetTypeSelect({ id: 0, name: "" })}}/>)}
        </div>
    );
};

export default MobileAddAsset;
