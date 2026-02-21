#!/bin/bash

# ==================================================
# Feature Setup Script for BusSupply Application
# ==================================================
# This script helps initialize and organize the 50 features
# for the local business supplies platform.
# Run this from the root of your project directory.

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}==================================================${NC}"
echo -e "${GREEN}BusSupply Feature Setup Script (No Docker)${NC}"
echo -e "${BLUE}==================================================${NC}"

# Check if running in correct directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: Please run this script from the root of the BusSupply project${NC}"
    echo -e "Make sure package.json is present"
    exit 1
fi

# Function to check command existence
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}Error: $1 is not installed${NC}"
        case $1 in
            node)
                echo "Please install Node.js from https://nodejs.org/"
                ;;
            npm)
                echo "Please install npm (usually comes with Node.js)"
                ;;
            python3)
                echo "Please install Python 3 from https://www.python.org/"
                ;;
            pip3)
                echo "Please install pip3 (usually comes with Python 3)"
                ;;
        esac
        exit 1
    else
        echo -e "${GREEN}✓ $1 is installed${NC}"
    fi
}

# Check prerequisites (no docker required now)
echo -e "\n${YELLOW}Checking prerequisites...${NC}"
check_command node
check_command npm
check_command python3
check_command pip3

# Install dependencies
echo -e "\n${YELLOW}Installing project dependencies...${NC}"
npm install
if [ -f "requirements.txt" ]; then
    pip3 install -r requirements.txt
fi
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Create necessary directories if they don't exist
echo -e "\n${YELLOW}Creating directory structure...${NC}"

# Base directories from your repo
mkdir -p app/features
mkdir -p components
mkdir -p inventory/services
mkdir -p finance
mkdir -p delivery
mkdir -p lib
mkdir -p marketplace
mkdir -p messaging
mkdir -p orders
mkdir -p public
mkdir -p styles
mkdir -p scripts
mkdir -p hooks

echo -e "${GREEN}✓ Directory structure created${NC}"

# Function to create feature placeholder files
create_feature_placeholder() {
    local feature_name=$1
    local feature_desc=$2
    local target_dir=$3
    
    # Convert feature name to camelCase for file naming
    local feature_file=$(echo "$feature_name" | sed 's/[^a-zA-Z0-9]//g' | tr '[:upper:]' '[:lower:]')
    
    echo -e "${BLUE}  Creating: $feature_name${NC}"
    
    # Create in appropriate directory
    case $target_dir in
        "app")
            mkdir -p "app/features/$feature_file"
            if [ ! -f "app/features/$feature_file/page.tsx" ]; then
                cat > "app/features/$feature_file/page.tsx" << EOF
import React from 'react';

export default function ${feature_name}Page() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">$feature_name</h1>
      <p className="text-gray-600">$feature_desc</p>
      <div className="mt-4 p-4 bg-gray-50 rounded">
        <p className="text-sm text-gray-500">Feature implementation in progress...</p>
      </div>
    </div>
  );
}
EOF
            fi
            
            if [ ! -f "app/features/$feature_file/README.md" ]; then
                echo "# $feature_name

$feature_desc

## Implementation Status
🚧 In Development

## Description
This feature is part of the 50-feature set for the local business supplies platform.

## API Endpoints
- GET /api/$feature_file
- POST /api/$feature_file

## Components
- Main component: \`page.tsx\`
- Services: To be implemented
- Types: To be defined

## Dependencies
- React
- Next.js API routes
" > "app/features/$feature_file/README.md"
            fi
            ;;
            
        "components")
            mkdir -p "components/$feature_file"
            if [ ! -f "components/$feature_file/index.tsx" ]; then
                cat > "components/$feature_file/index.tsx" << EOF
import React from 'react';

interface ${feature_name}Props {
  // Define props here
}

export const ${feature_name}: React.FC<${feature_name}Props> = () => {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="text-lg font-semibold">$feature_name</h3>
      <p className="text-sm text-gray-500 mt-1">$feature_desc</p>
      <div className="mt-3">
        {/* Component implementation */}
      </div>
    </div>
  );
};

export default ${feature_name};
EOF
            fi
            
            if [ ! -f "components/$feature_file/types.ts" ]; then
                cat > "components/$feature_file/types.ts" << EOF
export interface ${feature_name}Props {
  // Define your props types here
  className?: string;
  children?: React.ReactNode;
}

export interface ${feature_name}State {
  // Define your state types here
  isLoading: boolean;
  error: string | null;
}
EOF
            fi
            ;;
            
        "inventory")
            mkdir -p "inventory/services/$feature_file"
            if [ ! -f "inventory/services/$feature_file/service.py" ]; then
                cat > "inventory/services/$feature_file/service.py" << EOF
"""
$feature_name Service
$feature_desc
"""

from typing import Dict, List, Optional
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class ${feature_name}Service:
    def __init__(self):
        self.logger = logging.getLogger(__name__)
    
    def process(self, data: Dict) -> Dict:
        """
        Process $feature_name request
        """
        self.logger.info(f"Processing $feature_name with data: {data}")
        # Implementation goes here
        return {
            "status": "pending",
            "message": "$feature_name processing started",
            "timestamp": datetime.now().isoformat()
        }
    
    def validate(self, data: Dict) -> bool:
        """
        Validate input data
        """
        # Add validation logic
        return True
EOF
            fi
            ;;
            
        "finance")
            mkdir -p "finance/$feature_file"
            if [ ! -f "finance/$feature_file/routes.py" ]; then
                cat > "finance/$feature_file/routes.py" << EOF
from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('${feature_file}', __name__, url_prefix='/api/finance/${feature_file}')

@bp.route('/', methods=['GET'])
def get_${feature_file}():
    """Get $feature_name information"""
    return jsonify({
        'feature': '$feature_name',
        'description': '$feature_desc',
        'endpoint': '/api/finance/${feature_file}',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_${feature_file}():
    """Process $feature_name request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': '$feature_name request received'
    })
EOF
            fi
            ;;
            
        "delivery")
            mkdir -p "delivery/$feature_file"
            if [ ! -f "delivery/$feature_file/schema.py" ]; then
                cat > "delivery/$feature_file/schema.py" << EOF
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class ${feature_name}Request(BaseModel):
    """Schema for $feature_name requests"""
    order_id: str
    business_id: str
    delivery_address: str
    scheduled_time: Optional[datetime] = None
    special_instructions: Optional[str] = None

class ${feature_name}Response(BaseModel):
    """Schema for $feature_name responses"""
    request_id: str
    status: str
    estimated_delivery: Optional[datetime] = None
    tracking_number: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)
    
    class Config:
        orm_mode = True
EOF
            fi
            ;;
            
        "lib")
            mkdir -p "lib/$feature_file"
            if [ ! -f "lib/$feature_file/index.ts" ]; then
                cat > "lib/$feature_file/index.ts" << EOF
/**
 * $feature_name Library Module
 * $feature_desc
 */

export interface ${feature_name}Config {
  enabled: boolean;
  options?: Record<string, any>;
}

export class ${feature_name}Manager {
  private config: ${feature_name}Config;
  
  constructor(config: ${feature_name}Config) {
    this.config = config;
  }
  
  async initialize(): Promise<void> {
    console.log('Initializing $feature_name with config:', this.config);
    // Add initialization logic
  }
  
  async process(data: any): Promise<any> {
    // Add processing logic
    return {
      success: true,
      data,
      timestamp: new Date().toISOString()
    };
  }
}

// Export utility functions
export const format${feature_name}Data = (data: any): any => {
  // Add formatting logic
  return data;
};

export default ${feature_name}Manager;
EOF
            fi
            ;;
            
        "marketplace")
            mkdir -p "marketplace/$feature_file"
            if [ ! -f "marketplace/$feature_file/handlers.py" ]; then
                cat > "marketplace/$feature_file/handlers.py" << EOF
import json
from typing import Dict, Any
from datetime import datetime

class ${feature_name}Handler:
    """Handler for $feature_name marketplace functionality"""
    
    def __init__(self, db_connection=None):
        self.db = db_connection
        self.handler_name = "$feature_name"
    
    async def handle_request(self, request_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Handle marketplace request for $feature_name
        """
        # Validate request
        if not self.validate_request(request_data):
            return {
                'success': False,
                'error': 'Invalid request data',
                'handler': self.handler_name
            }
        
        # Process request
        result = await self.process_request(request_data)
        
        return {
            'success': True,
            'data': result,
            'handler': self.handler_name,
            'timestamp': datetime.now().isoformat()
        }
    
    def validate_request(self, data: Dict) -> bool:
        """Validate incoming request"""
        return bool(data and isinstance(data, dict))
    
    async def process_request(self, data: Dict) -> Dict:
        """Process the validated request"""
        # Add your processing logic here
        return {
            'received': data,
            'status': 'processed'
        }
EOF
            fi
            ;;
            
        "messaging")
            mkdir -p "messaging/$feature_file"
            if [ ! -f "messaging/$feature_file/consumer.py" ]; then
                cat > "messaging/$feature_file/consumer.py" << EOF
import asyncio
import json
from typing import Callable, Dict, Any
from datetime import datetime

class ${feature_name}Consumer:
    """Message consumer for $feature_name"""
    
    def __init__(self, queue_name: str = "${feature_file}"):
        self.queue_name = queue_name
        self.handlers: Dict[str, Callable] = {}
        self.running = False
    
    def register_handler(self, message_type: str, handler: Callable):
        """Register a message handler"""
        self.handlers[message_type] = handler
        print(f"Registered handler for {message_type}")
    
    async def start_consuming(self):
        """Start consuming messages"""
        self.running = True
        print(f"Started consuming from queue: {self.queue_name}")
        
        while self.running:
            try:
                # Simulate message consumption
                message = await self.get_next_message()
                if message:
                    await self.process_message(message)
                await asyncio.sleep(1)
            except Exception as e:
                print(f"Error consuming message: {e}")
    
    async def stop_consuming(self):
        """Stop consuming messages"""
        self.running = False
        print(f"Stopped consuming from queue: {self.queue_name}")
    
    async def get_next_message(self) -> Dict[str, Any]:
        """Get next message from queue (to be implemented)"""
        # Implement your message retrieval logic
        return None
    
    async def process_message(self, message: Dict[str, Any]):
        """Process a received message"""
        message_type = message.get('type', 'default')
        handler = self.handlers.get(message_type)
        
        if handler:
            await handler(message)
            print(f"Processed {message_type} message at {datetime.now()}")
        else:
            print(f"No handler for message type: {message_type}")
EOF
            fi
            ;;
            
        "orders")
            mkdir -p "orders/$feature_file"
            if [ ! -f "orders/$feature_file/handler.ts" ]; then
                cat > "orders/$feature_file/handler.ts" << EOF
import { NextApiRequest, NextApiResponse } from 'next';

export interface ${feature_name}Order {
  id: string;
  businessId: string;
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export class ${feature_name}OrderHandler {
  async createOrder(orderData: Partial<${feature_name}Order>): Promise<${feature_name}Order> {
    // Create order logic
    return {
      id: Math.random().toString(36).substring(7),
      businessId: orderData.businessId || '',
      items: orderData.items || [],
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
  
  async getOrder(orderId: string): Promise<${feature_name}Order | null> {
    // Get order logic
    return null;
  }
  
  async updateOrder(orderId: string, updates: Partial<${feature_name}Order>): Promise<${feature_name}Order | null> {
    // Update order logic
    return null;
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const handler = new ${feature_name}OrderHandler();
  
  switch (req.method) {
    case 'GET':
      const order = await handler.getOrder(req.query.id as string);
      res.status(200).json(order);
      break;
      
    case 'POST':
      const newOrder = await handler.createOrder(req.body);
      res.status(201).json(newOrder);
      break;
      
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
EOF
            fi
            ;;
    esac
}

echo -e "\n${YELLOW}Setting up feature placeholders...${NC}"

# Create feature placeholders based on your 50 features
echo -e "${BLUE}Creating Ordering & Catalog features...${NC}"
create_feature_placeholder "SmartSearch" "Advanced search with filters for category, price, brand" "app"
create_feature_placeholder "BulkOrdering" "Quantity discounts and bulk order management" "orders"
create_feature_placeholder "SavedTemplates" "Save and reuse order templates" "app"
create_feature_placeholder "QuickReorder" "One-click reorder from history" "orders"
create_feature_placeholder "BarcodeScanner" "Scan barcodes to find products" "inventory"
create_feature_placeholder "ProductComparison" "Compare products side by side" "components"
create_feature_placeholder "InventoryAvailability" "Real-time stock levels" "inventory"
create_feature_placeholder "BackInStock" "Notifications for out-of-stock items" "messaging"
create_feature_placeholder "CustomBundles" "Create custom product bundles" "inventory"
create_feature_placeholder "SubscriptionOrders" "Auto-replenishment orders" "orders"

echo -e "\n${BLUE}Creating Pricing & Payments features...${NC}"
create_feature_placeholder "TieredPricing" "Pricing based on business size" "finance"
create_feature_placeholder "QuoteRequests" "Request quotes for large orders" "finance"
create_feature_placeholder "PaymentTerms" "Net 30/60/90 payment terms" "finance"
create_feature_placeholder "MultiPayment" "Multiple payment method support" "finance"
create_feature_placeholder "SpendAnalytics" "Spend analysis dashboard" "lib"
create_feature_placeholder "BudgetCaps" "Department budget limits" "finance"
create_feature_placeholder "TaxExempt" "Tax-exempt purchasing" "finance"
create_feature_placeholder "PriceMatch" "Price match requests" "finance"
create_feature_placeholder "LoyaltyPoints" "Rewards program" "finance"
create_feature_placeholder "PromoCodes" "Promotional codes and flash sales" "finance"

echo -e "\n${BLUE}Creating Delivery & Logistics features...${NC}"
create_feature_placeholder "SameDayDelivery" "Same-day local delivery" "delivery"
create_feature_placeholder "OrderTracking" "Real-time order tracking" "delivery"
create_feature_placeholder "ScheduledDelivery" "Schedule delivery windows" "delivery"
create_feature_placeholder "InStorePickup" "Pickup options" "delivery"
create_feature_placeholder "RouteOptimization" "Optimize delivery routes" "delivery"
create_feature_placeholder "ContactlessDelivery" "Contactless delivery confirmation" "delivery"
create_feature_placeholder "MultiLocation" "Multi-location delivery" "delivery"
create_feature_placeholder "ProofOfDelivery" "Photo proof of delivery" "delivery"
create_feature_placeholder "ReturnPortal" "Return and exchange portal" "delivery"
create_feature_placeholder "PartialShipments" "Partial shipment tracking" "delivery"

echo -e "\n${BLUE}Creating Account & Team Management features...${NC}"
create_feature_placeholder "MultiUser" "Multi-user accounts with roles" "app"
create_feature_placeholder "ApprovalWorkflows" "Purchase approval workflows" "app"
create_feature_placeholder "DepartmentBudgets" "Department cost tracking" "finance"
create_feature_placeholder "EmployeeCards" "Employee purchasing cards" "finance"
create_feature_placeholder "AuditTrail" "Order and approval audit trail" "lib"
create_feature_placeholder "VendorManagement" "Multi-supplier management" "marketplace"
create_feature_placeholder "BusinessProfile" "Verified business credentials" "app"
create_feature_placeholder "CustomOnboarding" "Custom account onboarding" "app"

echo -e "\n${BLUE}Creating Supplier & Marketplace features...${NC}"
create_feature_placeholder "MultiSupplier" "Multiple local supplier listings" "marketplace"
create_feature_placeholder "SupplierRatings" "Ratings and reviews" "marketplace"
create_feature_placeholder "PreferredSupplier" "Preferred supplier designation" "marketplace"
create_feature_placeholder "RFQ" "Request for Quote to multiple suppliers" "marketplace"
create_feature_placeholder "SupplierChat" "Supplier messaging" "messaging"
create_feature_placeholder "SupplierDiscovery" "Discover new local suppliers" "marketplace"
create_feature_placeholder "Certifications" "Supplier certifications display" "marketplace"

echo -e "\n${BLUE}Creating Reporting & Intelligence features...${NC}"
create_feature_placeholder "SpendReports" "Exportable spend reports" "lib"
create_feature_placeholder "CategoryBreakdown" "Category spend analysis" "lib"
create_feature_placeholder "LowStockAlerts" "Usage-based low stock alerts" "inventory"
create_feature_placeholder "AIRecommendations" "AI purchasing recommendations" "lib"
create_feature_placeholder "AccountingIntegration" "QuickBooks/Xero integration" "lib"

# Update environment variables
echo -e "\n${YELLOW}Setting up environment...${NC}"
if [ ! -f ".env" ]; then
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo -e "${GREEN}✓ Created .env file from .env.example${NC}"
    else
        cat > ".env" << EOF
# BusSupply Environment Variables
NODE_ENV=development
PORT=3000

# Database (if using PostgreSQL)
DATABASE_URL=postgresql://localhost:5432/bussupply

# API Keys
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# External Services
# Add your API keys here
EOF
        echo -e "${GREEN}✓ Created default .env file${NC}"
    fi
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

# Update package.json with dev scripts if needed
echo -e "\n${YELLOW}Checking package.json scripts...${NC}"
if ! grep -q '"dev":' package.json; then
    # This is a safe way to check if you have jq installed, otherwise skip
    if command -v jq &> /dev/null; then
        tmp=$(mktemp)
        jq '.scripts.dev = "next dev"' package.json > "$tmp" && mv "$tmp" package.json
        echo -e "${GREEN}✓ Added dev script to package.json${NC}"
    else
        echo -e "${YELLOW}⚠ Please add this script to package.json manually:${NC}"
        echo '  "dev": "next dev"'
    fi
fi

# Run the add.sh script if it exists and is executable
if [ -f "add.sh" ]; then
    echo -e "\n${YELLOW}Running additional setup script...${NC}"
    chmod +x add.sh
    ./add.sh
fi

# Create a development start script
echo -e "\n${YELLOW}Creating development helper script...${NC}"
cat > "dev.sh" << 'EOF'
#!/bin/bash
# Helper script to start the development environment

echo "🚀 Starting BusSupply development server..."
npm run dev
EOF
chmod +x dev.sh

# Create a features summary
echo -e "\n${YELLOW}Creating features summary...${NC}"
cat > "FEATURES_SUMMARY.md" << EOF
# BusSupply Features Summary

## Overview
Total Features: 50
Setup Date: $(date)

## Feature Categories

### 1. Ordering & Catalog (10 features)
- SmartSearch - Advanced search with filters
- BulkOrdering - Quantity discounts
- SavedTemplates - Reusable order templates
- QuickReorder - One-click reordering
- BarcodeScanner - Scan to find products
- ProductComparison - Compare products
- InventoryAvailability - Real-time stock
- BackInStock - Out-of-stock notifications
- CustomBundles - Create product bundles
- SubscriptionOrders - Auto-replenishment

### 2. Pricing & Payments (10 features)
- TieredPricing - Volume-based pricing
- QuoteRequests - Request quotes
- PaymentTerms - Net terms
- MultiPayment - Multiple payment methods
- SpendAnalytics - Spending analysis
- BudgetCaps - Department budgets
- TaxExempt - Tax-exempt purchasing
- PriceMatch - Price matching
- LoyaltyPoints - Rewards program
- PromoCodes - Promotions

### 3. Delivery & Logistics (10 features)
- SameDayDelivery - Fast local delivery
- OrderTracking - Real-time tracking
- ScheduledDelivery - Schedule windows
- InStorePickup - Pickup options
- RouteOptimization - Efficient routes
- ContactlessDelivery - Safe delivery
- MultiLocation - Multiple sites
- ProofOfDelivery - Photo confirmation
- ReturnPortal - Easy returns
- PartialShipments - Split orders

### 4. Account & Team Management (8 features)
- MultiUser - Role-based access
- ApprovalWorkflows - Purchase approvals
- DepartmentBudgets - Cost tracking
- EmployeeCards - Limited purchasing
- AuditTrail - Complete history
- VendorManagement - Supplier management
- BusinessProfile - Verified credentials
- CustomOnboarding - Tailored setup

### 5. Supplier & Marketplace (7 features)
- MultiSupplier - Multiple suppliers
- SupplierRatings - Reviews
- PreferredSupplier - Favorites
- RFQ - Request for Quote
- SupplierChat - Direct messaging
- SupplierDiscovery - Find suppliers
- Certifications - Supplier credentials

### 6. Reporting & Intelligence (5 features)
- SpendReports - Exportable reports
- CategoryBreakdown - Spend analysis
- LowStockAlerts - Inventory warnings
- AIRecommendations - Smart suggestions
- AccountingIntegration - QuickBooks/Xero

## Directory Structure
\`\`\`
├── app/features/           # Next.js pages and routes
├── components/             # React components
├── inventory/              # Inventory management
├── finance/                # Payment and pricing
├── delivery/               # Logistics
├── marketplace/            # Supplier features
├── messaging/              # Communication
├── orders/                 # Order processing
├── lib/                    # Shared utilities
└── scripts/                # Helper scripts
\`\`\`

## Getting Started
1. Run \`npm install\` (already done)
2. Start the dev server: \`./dev.sh\` or \`npm run dev\`
3. Visit http://localhost:3000
4. Check individual feature READMEs for details

## Next Steps
- [ ] Configure database connection
- [ ] Set up authentication
- [ ] Implement core business logic
- [ ] Add API endpoints
- [ ] Create UI components
- [ ] Write tests
- [ ] Deploy to production

For more information, check:
- README_IMPLEMENTATION.md
- PRODUCTS_SUMMARY.md
- TROUBLESHOOTING.md
EOF

# Final steps
echo -e "\n${BLUE}==================================================${NC}"
echo -e "${GREEN}✅ Feature setup complete! (No Docker required)${NC}"
echo -e "${BLUE}==================================================${NC}"

echo -e "\n${YELLOW}Summary:${NC}"
echo -e "  📁 Created 50 feature placeholders"
echo -e "  📝 Generated FEATURES_SUMMARY.md"
echo -e "  🔧 Created dev.sh helper script"
echo -e "  ⚙️  Environment file ready"

echo -e "\n${GREEN}Next steps:${NC}"
echo -e "1. Start the development server: ${YELLOW}./dev.sh${NC} or ${YELLOW}npm run dev${NC}"
echo -e "2. Access the application at: ${YELLOW}http://localhost:3000${NC}"
echo -e "3. Review the features in FEATURES_SUMMARY.md"
echo -e "4. Update the .env file with your configuration"
echo -e "5. Start implementing each feature in its directory"

echo -e "\n${YELLOW}Feature directories created:${NC}"
ls -la app/features/ | grep -v total | head -10
echo -e "${BLUE}... and more (total 50 features)${NC}"

echo -e "\n${YELLOW}To see all features:${NC}"
echo -e "  ${GREEN}ls -la app/features/ components/ inventory/ finance/ delivery/ marketplace/ messaging/ orders/ lib/${NC}"

echo -e "\n${BLUE}Happy coding! 🚀${NC}"