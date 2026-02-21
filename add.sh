#!/bin/bash

# Business Supply & Group Buying App - Feature Setup Script
# Run this from the root project directory

echo "🚀 Setting up Business Supply & Group Buying App features..."
echo "=============================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to create directory if it doesn't exist
create_dir() {
    if [ ! -d "$1" ]; then
        mkdir -p "$1"
        echo -e "${GREEN}✓ Created directory: $1${NC}"
    else
        echo -e "${BLUE}• Directory already exists: $1${NC}"
    fi
}

# Function to create file with content
create_file() {
    if [ ! -f "$1" ]; then
        echo "$2" > "$1"
        echo -e "${GREEN}✓ Created file: $1${NC}"
    else
        echo -e "${BLUE}• File already exists: $1${NC}"
    fi
}

echo -e "\n${BLUE}Step 1: Creating directory structure...${NC}"
echo "--------------------------------------------------------------"

# Create main feature directories
create_dir "src/features/core-purchasing"
create_dir "src/features/group-buying"
create_dir "src/features/business-profiles"
create_dir "src/features/supplier-management"
create_dir "src/features/inventory"
create_dir "src/features/savings-deals"
create_dir "src/features/payments-finance"
create_dir "src/features/logistics-delivery"
create_dir "src/features/community-collaboration"
create_dir "src/features/admin-operations"

# Create shared components and utilities
create_dir "src/shared/components"
create_dir "src/shared/hooks"
create_dir "src/shared/utils"
create_dir "src/shared/types"
create_dir "src/shared/constants"
create_dir "src/shared/services"

# Create API routes directory
create_dir "src/app/api"

echo -e "\n${BLUE}Step 2: Creating core feature files...${NC}"
echo "--------------------------------------------------------------"

# Core Purchasing Features
create_file "src/features/core-purchasing/ProductCatalog.tsx" "import React from 'react';

export const ProductCatalog: React.FC = () => {
  return (
    <div className=\"product-catalog\">
      <h2>Business-Grade Supplies Catalog</h2>
      {/* Product listing with bulk pricing tiers */}
    </div>
  );
};"

create_file "src/features/core-purchasing/BulkPricing.tsx" "import React from 'react';

interface BulkTier {
  quantity: number;
  price: number;
}

export const BulkPricing: React.FC<{ tiers: BulkTier[] }> = ({ tiers }) => {
  return (
    <div className=\"bulk-pricing\">
      <h3>Volume Pricing</h3>
      <ul>
        {tiers.map((tier, index) => (
          <li key={index}>Buy {tier.quantity}+: \${tier.price} each</li>
        ))}
      </ul>
    </div>
  );
};"

create_file "src/features/core-purchasing/QuickReorder.tsx" "import React from 'react';

export const QuickReorder: React.FC = () => {
  return (
    <div className=\"quick-reorder\">
      <h3>Quick Reorder</h3>
      <select>
        <option>Select from past orders...</option>
      </select>
      <button>Reorder Selected Items</button>
    </div>
  );
};"

create_file "src/features/core-purchasing/SavedLists.tsx" "import React from 'react';

export const SavedLists: React.FC = () => {
  return (
    <div className=\"saved-lists\">
      <h3>Saved Shopping Lists</h3>
      <div className=\"list-container\">
        {/* Template lists will appear here */}
      </div>
      <button>Create New Template</button>
    </div>
  );
};"

create_file "src/features/core-purchasing/RecurringOrders.tsx" "import React from 'react';

export const RecurringOrders: React.FC = () => {
  return (
    <div className=\"recurring-orders\">
      <h3>Scheduled Orders</h3>
      <div className=\"schedule-form\">
        <input type=\"text\" placeholder=\"Product\" />
        <select>
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Quarterly</option>
        </select>
        <button>Schedule Order</button>
      </div>
    </div>
  );
};"

create_file "src/features/core-purchasing/MultiLocationManager.tsx" "import React from 'react';

export const MultiLocationManager: React.FC = () => {
  return (
    <div className=\"multi-location\">
      <h3>Multi-Location Management</h3>
      <div className=\"location-selector\">
        <select multiple>
          <option>Main Office</option>
          <option>Warehouse A</option>
          <option>Retail Store</option>
        </select>
      </div>
    </div>
  );
};"

create_file "src/features/core-purchasing/PurchaseOrderGenerator.tsx" "import React from 'react';

export const PurchaseOrderGenerator: React.FC = () => {
  return (
    <div className=\"po-generator\">
      <h3>Generate Purchase Order</h3>
      <div className=\"po-form\">
        <input type=\"text\" placeholder=\"PO Number\" />
        <input type=\"date\" placeholder=\"Order Date\" />
        <input type=\"date\" placeholder=\"Required By\" />
        <button>Generate PO</button>
      </div>
    </div>
  );
};"

create_file "src/features/core-purchasing/PaymentTerms.tsx" "import React from 'react';

export const PaymentTerms: React.FC = () => {
  return (
    <div className=\"payment-terms\">
      <h3>Payment Terms</h3>
      <select>
        <option>Net 30</option>
        <option>Net 60</option>
        <option>Net 90</option>
      </select>
    </div>
  );
};"

create_file "src/features/core-purchasing/TaxExemptManager.tsx" "import React from 'react';

export const TaxExemptManager: React.FC = () => {
  return (
    <div className=\"tax-exempt\">
      <h3>Tax-Exempt Status</h3>
      <div className=\"tax-status\">
        <label>
          <input type=\"checkbox\" /> Apply tax-exempt status
        </label>
        <input type=\"text\" placeholder=\"Tax Exemption Certificate #\" />
      </div>
    </div>
  );
};"

create_file "src/features/core-purchasing/MultiUserAccounts.tsx" "import React from 'react';

export const MultiUserAccounts: React.FC = () => {
  return (
    <div className=\"multi-user\">
      <h3>Team Members</h3>
      <div className=\"user-list\">
        {/* User list with permissions */}
      </div>
      <button>Add Team Member</button>
    </div>
  );
};"

# Group Buying Features
create_file "src/features/group-buying/LiveGroupBuys.tsx" "import React from 'react';

export const LiveGroupBuys: React.FC = () => {
  return (
    <div className=\"live-group-buys\">
      <h2>Active Group Buys</h2>
      <div className=\"group-buy-grid\">
        {/* Group buy listings will appear here */}
      </div>
    </div>
  );
};"

create_file "src/features/group-buying/GroupBuyCreator.tsx" "import React from 'react';

export const GroupBuyCreator: React.FC = () => {
  return (
    <div className=\"group-buy-creator\">
      <h3>Start a Group Buy</h3>
      <form>
        <input type=\"text\" placeholder=\"Product name\" />
        <input type=\"number\" placeholder=\"Target quantity\" />
        <input type=\"number\" placeholder=\"Target price\" />
        <input type=\"datetime-local\" placeholder=\"End time\" />
        <button>Create Group Buy</button>
      </form>
    </div>
  );
};"

create_file "src/features/group-buying/CountdownTimer.tsx" "import React, { useState, useEffect } from 'react';

export const CountdownTimer: React.FC<{ endTime: Date }> = ({ endTime }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime.getTime() - now;
      
      if (distance < 0) {
        setTimeLeft('EXPIRED');
        clearInterval(timer);
      } else {
        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  return <div className=\"countdown-timer\">Time left: {timeLeft}</div>;
};"

create_file "src/features/group-buying/ParticipantTracker.tsx" "import React from 'react';

export const ParticipantTracker: React.FC<{ current: number; target: number }> = ({ current, target }) => {
  const percentage = (current / target) * 100;
  
  return (
    <div className=\"participant-tracker\">
      <div className=\"progress-bar\">
        <div className=\"progress\" style={{ width: `${percentage}%` }}></div>
      </div>
      <p>{current} of {target} participants needed</p>
    </div>
  );
};"

create_file "src/features/group-buying/AutoJoin.tsx" "import React from 'react';

export const AutoJoin: React.FC = () => {
  return (
    <div className=\"auto-join\">
      <h4>Auto-Join Settings</h4>
      <label>
        <input type=\"checkbox\" /> Auto-join group buys for frequently ordered items
      </label>
    </div>
  );
};"

create_file "src/features/group-buying/NeighborhoodPools.tsx" "import React from 'react';

export const NeighborhoodPools: React.FC = () => {
  return (
    <div className=\"neighborhood-pools\">
      <h3>Neighborhood Buying Pools</h3>
      <select>
        <option>Downtown Business District</option>
        <option>Industrial Park</option>
        <option>Tech Corridor</option>
      </select>
    </div>
  );
};"

create_file "src/features/group-buying/IndustryChannels.tsx" "import React from 'react';

export const IndustryChannels: React.FC = () => {
  return (
    <div className=\"industry-channels\">
      <h3>Industry Channels</h3>
      <div className=\"channel-tags\">
        <span>Restaurants</span>
        <span>Retail</span>
        <span>Healthcare</span>
        <span>Manufacturing</span>
      </div>
    </div>
  );
};"

create_file "src/features/group-buying/SplitOrderTool.tsx" "import React from 'react';

export const SplitOrderTool: React.FC = () => {
  return (
    <div className=\"split-order\">
      <h3>Split Order Coordinator</h3>
      <div className=\"split-interface\">
        {/* Order splitting UI */}
      </div>
    </div>
  );
};"

create_file "src/features/group-buying/GroupBuyChat.tsx" "import React from 'react';

export const GroupBuyChat: React.FC = () => {
  return (
    <div className=\"group-chat\">
      <div className=\"chat-messages\">
        {/* Messages will appear here */}
      </div>
      <input type=\"text\" placeholder=\"Type your message...\" />
      <button>Send</button>
    </div>
  );
};"

create_file "src/features/group-buying/PriceTierNotifications.tsx" "import React from 'react';

export const PriceTierNotifications: React.FC = () => {
  return (
    <div className=\"tier-notifications\">
      <h4>Price Tier Alerts</h4>
      <div className=\"alert-settings\">
        <label>
          <input type=\"checkbox\" /> Notify when new tier is reached
        </label>
      </div>
    </div>
  );
};"

# Business Profiles & Networking
create_file "src/features/business-profiles/BusinessProfile.tsx" "import React from 'react';

export const BusinessProfile: React.FC = () => {
  return (
    <div className=\"business-profile\">
      <h2>Business Profile</h2>
      <div className=\"profile-form\">
        <input type=\"text\" placeholder=\"Business name\" />
        <select>
          <option>Select industry...</option>
          <option>Restaurant</option>
          <option>Retail</option>
          <option>Office</option>
          <option>Healthcare</option>
        </select>
        <input type=\"text\" placeholder=\"Business address\" />
        <input type=\"text\" placeholder=\"Business size\" />
        <button>Save Profile</button>
      </div>
    </div>
  );
};"

create_file "src/features/business-profiles/VerifiedBadge.tsx" "import React from 'react';

export const VerifiedBadge: React.FC = () => {
  return (
    <div className=\"verified-badge\">
      <span className=\"badge\">✓ Verified Local Business</span>
    </div>
  );
};"

create_file "src/features/business-profiles/BusinessConnections.tsx" "import React from 'react';

export const BusinessConnections: React.FC = () => {
  return (
    <div className=\"business-connections\">
      <h3>Network</h3>
      <div className=\"connection-suggestions\">
        <h4>Nearby Businesses</h4>
        {/* Connection suggestions */}
      </div>
    </div>
  );
};"

create_file "src/features/business-profiles/BusinessDirectory.tsx" "import React from 'react';

export const BusinessDirectory: React.FC = () => {
  return (
    <div className=\"business-directory\">
      <h2>Local Business Directory</h2>
      <input type=\"text\" placeholder=\"Search businesses...\" />
      <div className=\"directory-list\">
        {/* Directory entries */}
      </div>
    </div>
  );
};"

create_file "src/features/business-profiles/Recommendations.tsx" "import React from 'react';

export const Recommendations: React.FC = () => {
  return (
    <div className=\"recommendations\">
      <h3>Recommended for You</h3>
      <div className=\"rec-list\">
        <p>Businesses like yours also buy...</p>
        {/* Recommendations */}
      </div>
    </div>
  );
};"

# Supplier & Vendor Management
create_file "src/features/supplier-management/MultiVendorMarketplace.tsx" "import React from 'react';

export const MultiVendorMarketplace: React.FC = () => {
  return (
    <div className=\"vendor-marketplace\">
      <h2>Supplier Marketplace</h2>
      <div className=\"vendor-grid\">
        {/* Vendor listings */}
      </div>
    </div>
  );
};"

create_file "src/features/supplier-management/SupplierVerification.tsx" "import React from 'react';

export const SupplierVerification: React.FC = () => {
  return (
    <div className=\"supplier-verification\">
      <span className=\"verified-supplier\">✓ Verified Supplier</span>
    </div>
  );
};"

create_file "src/features/supplier-management/SupplierRatings.tsx" "import React from 'react';

export const SupplierRatings: React.FC<{ rating: number; reviews: number }> = ({ rating, reviews }) => {
  return (
    <div className=\"supplier-ratings\">
      <div className=\"stars\">
        {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      </div>
      <span>{rating} ({reviews} reviews)</span>
    </div>
  );
};"

create_file "src/features/supplier-management/ResponseTimeTracker.tsx" "import React from 'react';

export const ResponseTimeTracker: React.FC<{ hours: number }> = ({ hours }) => {
  return (
    <div className=\"response-time\">
      <span>Avg. response: {hours}h</span>
    </div>
  );
};"

create_file "src/features/supplier-management/RFQTool.tsx" "import React from 'react';

export const RFQTool: React.FC = () => {
  return (
    <div className=\"rfq-tool\">
      <h3>Request for Quote</h3>
      <form>
        <input type=\"text\" placeholder=\"Product/Service\" />
        <input type=\"number\" placeholder=\"Quantity\" />
        <textarea placeholder=\"Additional requirements...\"></textarea>
        <button>Send RFQ</button>
      </form>
    </div>
  );
};"

create_file "src/features/supplier-management/NegotiationTool.tsx" "import React from 'react';

export const NegotiationTool: React.FC = () => {
  return (
    <div className=\"negotiation-tool\">
      <h3>Direct Negotiation</h3>
      <div className=\"negotiation-interface\">
        {/* Negotiation UI */}
      </div>
    </div>
  );
};"

# Inventory Management
create_file "src/features/inventory/InventoryTracker.tsx" "import React from 'react';

export const InventoryTracker: React.FC = () => {
  return (
    <div className=\"inventory-tracker\">
      <h2>Inventory Management</h2>
      <div className=\"inventory-list\">
        {/* Inventory items */}
      </div>
    </div>
  );
};"

create_file "src/features/inventory/LowStockAlerts.tsx" "import React from 'react';

export const LowStockAlerts: React.FC = () => {
  return (
    <div className=\"low-stock-alerts\">
      <h3>Low Stock Alerts</h3>
      <div className=\"alert-list\">
        {/* Alerts */}
      </div>
    </div>
  );
};"

create_file "src/features/inventory/AutoReorder.tsx" "import React from 'react';

export const AutoReorder: React.FC = () => {
  return (
    <div className=\"auto-reorder\">
      <h3>Auto-Reorder Settings</h3>
      <label>
        <input type=\"checkbox\" /> Enable auto-reorder
      </label>
      <input type=\"number\" placeholder=\"Reorder threshold\" />
    </div>
  );
};"

create_file "src/features/inventory/InventoryForecast.tsx" "import React from 'react';

export const InventoryForecast: React.FC = () => {
  return (
    <div className=\"inventory-forecast\">
      <h3>Demand Forecast</h3>
      <div className=\"forecast-chart\">
        {/* Chart component */}
      </div>
    </div>
  );
};"

create_file "src/features/inventory/ExpirationTracker.tsx" "import React from 'react';

export const ExpirationTracker: React.FC = () => {
  return (
    <div className=\"expiration-tracker\">
      <h3>Expiration Tracking</h3>
      <div className=\"expiring-items\">
        {/* Items approaching expiration */}
      </div>
    </div>
  );
};"

create_file "src/features/inventory/BarcodeScanner.tsx" "import React from 'react';

export const BarcodeScanner: React.FC = () => {
  return (
    <div className=\"barcode-scanner\">
      <h3>Scan Barcode/QR</h3>
      <button>Start Scanner</button>
      <div className=\"scanner-view\">
        {/* Scanner view */}
      </div>
    </div>
  );
};"

# Savings & Deals
create_file "src/features/savings-deals/DailyDeals.tsx" "import React from 'react';

export const DailyDeals: React.FC = () => {
  return (
    <div className=\"daily-deals\">
      <h2>Today's Deals</h2>
      <div className=\"deals-grid\">
        {/* Deal listings */}
      </div>
    </div>
  );
};"

create_file "src/features/savings-deals/FlashSales.tsx" "import React from 'react';

export const FlashSales: React.FC = () => {
  return (
    <div className=\"flash-sales\">
      <h3>Flash Sales</h3>
      <div className=\"flash-grid\">
        {/* Flash sale items */}
      </div>
    </div>
  );
};"

create_file "src/features/savings-deals/LoyaltyProgram.tsx" "import React from 'react';

export const LoyaltyProgram: React.FC = () => {
  return (
    <div className=\"loyalty-program\">
      <h3>Loyalty Points</h3>
      <div className=\"points-display\">
        <span className=\"points\">1,250 points</span>
        <progress value=\"1250\" max=\"5000\"></progress>
      </div>
    </div>
  );
};"

create_file "src/features/savings-deals/CashbackTracker.tsx" "import React from 'react';

export const CashbackTracker: React.FC = () => {
  return (
    <div className=\"cashback-tracker\">
      <h3>Cashback Earned</h3>
      <span className=\"cashback-amount\">$45.20</span>
      <button>Redeem</button>
    </div>
  );
};"

create_file "src/features/savings-deals/PriceDropAlerts.tsx" "import React from 'react';

export const PriceDropAlerts: React.FC = () => {
  return (
    <div className=\"price-drop-alerts\">
      <h3>Price Drop Alerts</h3>
      <div className=\"watched-items\">
        {/* Watched items */}
      </div>
    </div>
  );
};"

# Payments & Finance
create_file "src/features/payments-finance/PaymentMethods.tsx" "import React from 'react';

export const PaymentMethods: React.FC = () => {
  return (
    <div className=\"payment-methods\">
      <h2>Payment Methods</h2>
      <div className=\"method-list\">
        <button>Add Credit Card</button>
        <button>Add Bank Account (ACH)</button>
        <button>Wire Transfer</button>
      </div>
    </div>
  );
};"

create_file "src/features/payments-finance/CreditLine.tsx" "import React from 'react';

export const CreditLine: React.FC = () => {
  return (
    <div className=\"credit-line\">
      <h3>Business Credit Line</h3>
      <div className=\"credit-info\">
        <span>Available: $50,000</span>
        <span>Used: $12,500</span>
      </div>
    </div>
  );
};"

create_file "src/features/payments-finance/InvoiceManager.tsx" "import React from 'react';

export const InvoiceManager: React.FC = () => {
  return (
    <div className=\"invoice-manager\">
      <h3>Invoice Management</h3>
      <div className=\"invoice-list\">
        {/* Invoices */}
      </div>
    </div>
  );
};"

create_file "src/features/payments-finance/SplitPayment.tsx" "import React from 'react';

export const SplitPayment: React.FC = () => {
  return (
    <div className=\"split-payment\">
      <h4>Split Payment</h4>
      <div className=\"cost-centers\">
        <label>
          <input type=\"checkbox\" /> Department A (50%)
        </label>
        <label>
          <input type=\"checkbox\" /> Department B (50%)
        </label>
      </div>
    </div>
  );
};"

create_file "src/features/payments-finance/ExpenseCategorizer.tsx" "import React from 'react';

export const ExpenseCategorizer: React.FC = () => {
  return (
    <div className=\"expense-categorizer\">
      <select>
        <option>Select category...</option>
        <option>Office Supplies</option>
        <option>Equipment</option>
        <option>Services</option>
        <option>Raw Materials</option>
      </select>
    </div>
  );
};"

create_file "src/features/payments-finance/QuickBooksSync.tsx" "import React from 'react';

export const QuickBooksSync: React.FC = () => {
  return (
    <div className=\"accounting-sync\">
      <h4>Accounting Integration</h4>
      <button>Sync with QuickBooks</button>
      <button>Sync with Xero</button>
      <button>Sync with FreshBooks</button>
    </div>
  );
};"

# Logistics & Delivery
create_file "src/features/logistics-delivery/DeliveryScheduler.tsx" "import React from 'react';

export const DeliveryScheduler: React.FC = () => {
  return (
    <div className=\"delivery-scheduler\">
      <h3>Schedule Delivery</h3>
      <input type=\"datetime-local\" />
      <select>
        <option>Standard Delivery</option>
        <option>Express Delivery</option>
        <option>Same-Day</option>
      </select>
    </div>
  );
};"

create_file "src/features/logistics-delivery/OrderTracker.tsx" "import React from 'react';

export const OrderTracker: React.FC<{ orderId: string }> = ({ orderId }) => {
  return (
    <div className=\"order-tracker\">
      <h3>Track Order #{orderId}</h3>
      <div className=\"tracking-timeline\">
        {/* Timeline */}
      </div>
    </div>
  );
};"

create_file "src/features/logistics-delivery/ConsolidatedDelivery.tsx" "import React from 'react';

export const ConsolidatedDelivery: React.FC = () => {
  return (
    <div className=\"consolidated-delivery\">
      <h3>Consolidate Shipments</h3>
      <div className=\"pending-orders\">
        {/* Orders ready for consolidation */}
      </div>
    </div>
  );
};"

create_file "src/features/logistics-delivery/PickupLocator.tsx" "import React from 'react';

export const PickupLocator: React.FC = () => {
  return (
    <div className=\"pickup-locator\">
      <h3>Find Pickup Points</h3>
      <input type=\"text\" placeholder=\"Enter zip code\" />
      <div className=\"location-list\">
        {/* Nearby pickup locations */}
      </div>
    </div>
  );
};"

create_file "src/features/logistics-delivery/SharedDelivery.tsx" "import React from 'react';

export const SharedDelivery: React.FC = () => {
  return (
    <div className=\"shared-delivery\">
      <h4>Coordinate Shared Delivery</h4>
      <div className=\"nearby-businesses\">
        {/* Businesses nearby for shared delivery */}
      </div>
    </div>
  );
};"

# Community & Collaboration
create_file "src/features/community-collaboration/IndustryForums.tsx" "import React from 'react';

export const IndustryForums: React.FC = () => {
  return (
    <div className=\"industry-forums\">
      <h2>Industry Forums</h2>
      <div className=\"forum-categories\">
        {/* Forum categories */}
      </div>
    </div>
  );
};"

create_file "src/features/community-collaboration/ISOBoard.tsx" "import React from 'react';

export const ISOBoard: React.FC = () => {
  return (
    <div className=\"iso-board\">
      <h3>In Search Of</h3>
      <div className=\"iso-posts\">
        {/* ISO listings */}
      </div>
      <button>Post Request</button>
    </div>
  );
};"

create_file "src/features/community-collaboration/ExcessInventoryMarketplace.tsx" "import React from 'react';

export const ExcessInventoryMarketplace: React.FC = () => {
  return (
    <div className=\"excess-inventory\">
      <h3>Sell Excess Inventory</h3>
      <div className=\"surplus-listings\">
        {/* Surplus items */}
      </div>
    </div>
  );
};"

create_file "src/features/community-collaboration/SkillSwap.tsx" "import React from 'react';

export const SkillSwap: React.FC = () => {
  return (
    <div className=\"skill-swap\">
      <h3>Skill & Service Swap</h3>
      <div className=\"swap-board\">
        {/* Skill exchange listings */}
      </div>
    </div>
  );
};"

create_file "src/features/community-collaboration/EventCalendar.tsx" "import React from 'react';

export const EventCalendar: React.FC = () => {
  return (
    <div className=\"event-calendar\">
      <h3>Local Business Events</h3>
      <div className=\"calendar-view\">
        {/* Calendar */}
      </div>
    </div>
  );
};"

# Admin & Operations
create_file "src/features/admin-operations/RoleBasedAccess.tsx" "import React from 'react';

export const RoleBasedAccess: React.FC = () => {
  return (
    <div className=\"role-access\">
      <h3>Role Management</h3>
      <select>
        <option>Owner</option>
        <option>Manager</option>
        <option>Purchaser</option>
        <option>Viewer</option>
      </select>
    </div>
  );
};"

create_file "src/features/admin-operations/ApprovalWorkflows.tsx" "import React from 'react';

export const ApprovalWorkflows: React.FC = () => {
  return (
    <div className=\"approval-workflows\">
      <h3>Purchase Approvals</h3>
      <div className=\"pending-approvals\">
        {/* Pending approvals */}
      </div>
    </div>
  );
};"

create_file "src/features/admin-operations/AuditTrail.tsx" "import React from 'react';

export const AuditTrail: React.FC = () => {
  return (
    <div className=\"audit-trail\">
      <h3>Audit Trail</h3>
      <div className=\"audit-log\">
        {/* Audit entries */}
      </div>
    </div>
  );
};"

create_file "src/features/admin-operations/CustomReports.tsx" "import React from 'react';

export const CustomReports: React.FC = () => {
  return (
    <div className=\"custom-reports\">
      <h3>Generate Report</h3>
      <select>
        <option>Order History</option>
        <option>Spending Analysis</option>
        <option>Supplier Performance</option>
        <option>Inventory Status</option>
      </select>
      <button>Export CSV</button>
      <button>Export PDF</button>
    </div>
  );
};"

# API Routes
create_file "src/app/api/group-buys/route.ts" "import { NextResponse } from 'next/server';

export async function GET() {
  // Fetch active group buys
  return NextResponse.json({ groupBuys: [] });
}

export async function POST(request: Request) {
  const body = await request.json();
  // Create new group buy
  return NextResponse.json({ success: true, groupBuy: body });
}"

create_file "src/app/api/suppliers/route.ts" "import { NextResponse } from 'next/server';

export async function GET() {
  // Fetch suppliers
  return NextResponse.json({ suppliers: [] });
}

export async function POST(request: Request) {
  const body = await request.json();
  // Add new supplier
  return NextResponse.json({ success: true, supplier: body });
}"

# Shared types
create_file "src/shared/types/index.ts" "export interface Business {
  id: string;
  name: string;
  industry: string;
  size: 'micro' | 'small' | 'medium';
  verified: boolean;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  bulkTiers: BulkTier[];
  supplierId: string;
  category: string;
}

export interface BulkTier {
  quantity: number;
  price: number;
}

export interface GroupBuy {
  id: string;
  productId: string;
  targetQuantity: number;
  currentQuantity: number;
  targetPrice: number;
  currentPrice: number;
  endTime: Date;
  participants: string[];
}

export interface Order {
  id: string;
  businessId: string;
  items: OrderItem[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  total: number;
  createdAt: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Supplier {
  id: string;
  name: string;
  verified: boolean;
  rating: number;
  responseTime: number;
  categories: string[];
}"

# Shared constants
create_file "src/shared/constants/index.ts" "export const INDUSTRIES = [
  'Restaurant',
  'Retail',
  'Office',
  'Healthcare',
  'Manufacturing',
  'Construction',
  'Technology',
  'Education',
  'Hospitality',
  'Agriculture'
] as const;

export const BUSINESS_SIZES = {
  MICRO: '1-10 employees',
  SMALL: '11-50 employees',
  MEDIUM: '51-200 employees'
} as const;

export const PAYMENT_TERMS = ['Net 30', 'Net 60', 'Net 90'] as const;

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered'
} as const;

export const ROLES = {
  OWNER: 'owner',
  MANAGER: 'manager',
  PURCHASER: 'purchaser',
  VIEWER: 'viewer'
} as const;"

# Shared hooks
create_file "src/shared/hooks/useGroupBuy.ts" "import { useState, useEffect } from 'react';

export const useGroupBuy = (groupId: string) => {
  const [groupBuy, setGroupBuy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch group buy data
    const fetchGroupBuy = async () => {
      try {
        const response = await fetch(`/api/group-buys/${groupId}`);
        const data = await response.json();
        setGroupBuy(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGroupBuy();
  }, [groupId]);

  return { groupBuy, loading, error };
};"

create_file "src/shared/hooks/useInventory.ts" "import { useState, useEffect } from 'react';

export const useInventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch inventory
    const fetchInventory = async () => {
      try {
        const response = await fetch('/api/inventory');
        const data = await response.json();
        setInventory(data);
      } catch (error) {
        console.error('Error fetching inventory:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  const updateStock = (productId: string, quantity: number) => {
    setInventory(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, stock: item.stock - quantity }
          : item
      )
    );
  };

  return { inventory, loading, updateStock };
};"

# Shared services
create_file "src/shared/services/api.ts" "const API_BASE = '/api';

export const api = {
  // Products
  getProducts: async () => {
    const response = await fetch(`${API_BASE}/products`);
    return response.json();
  },

  // Group Buys
  getGroupBuys: async () => {
    const response = await fetch(`${API_BASE}/group-buys`);
    return response.json();
  },

  createGroupBuy: async (data: any) => {
    const response = await fetch(`${API_BASE}/group-buys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Orders
  createOrder: async (data: any) => {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Suppliers
  getSuppliers: async () => {
    const response = await fetch(`${API_BASE}/suppliers`);
    return response.json();
  }
};"

# Shared utilities
create_file "src/shared/utils/formatting.ts" "export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  return phone;
};

export const calculateBulkPrice = (basePrice: number, quantity: number, tiers: any[]): number => {
  const applicableTier = tiers
    .sort((a, b) => b.quantity - a.quantity)
    .find(tier => quantity >= tier.quantity);
  
  return applicableTier ? applicableTier.price : basePrice;
};"

# Main dashboard component
create_file "src/components/Dashboard.tsx" "import React from 'react';
import { LiveGroupBuys } from '../features/group-buying/LiveGroupBuys';
import { DailyDeals } from '../features/savings-deals/DailyDeals';
import { InventoryTracker } from '../features/inventory/InventoryTracker';
import { BusinessProfile } from '../features/business-profiles/BusinessProfile';

export const Dashboard: React.FC = () => {
  return (
    <div className=\"dashboard\">
      <header className=\"dashboard-header\">
        <h1>Business Supply Dashboard</h1>
        <div className=\"user-menu\">
          {/* User menu */}
        </div>
      </header>
      
      <div className=\"dashboard-grid\">
        <div className=\"grid-item span-2\">
          <LiveGroupBuys />
        </div>
        
        <div className=\"grid-item\">
          <DailyDeals />
        </div>
        
        <div className=\"grid-item\">
          <InventoryTracker />
        </div>
        
        <div className=\"grid-item\">
          <BusinessProfile />
        </div>
      </div>
    </div>
  );
};"

# Update package.json with new dependencies
echo -e "\n${BLUE}Step 3: Adding dependencies to package.json...${NC}"
echo "--------------------------------------------------------------"

if [ -f "package.json" ]; then
  # Add required dependencies
  npm install --save \
    @types/react \
    react-router-dom \
    axios \
    date-fns \
    react-hot-toast \
    react-hook-form \
    zod \
    @hookform/resolvers \
    @headlessui/react \
    @heroicons/react \
    chart.js \
    react-chartjs-2 \
    react-barcode-scanner \
    react-qr-reader \
    react-table \
    react-virtual \
    react-intersection-observer \
    swr \
    zustand \
    @tanstack/react-query \
    react-dropzone \
    react-datepicker \
    react-phone-number-input \
    react-credit-cards \
    @stripe/stripe-js \
    @stripe/react-stripe-js
  
  echo -e "${GREEN}✓ Dependencies added${NC}"
else
  echo -e "${RED}⚠ package.json not found. Please install dependencies manually:${NC}"
  echo "npm install @types/react react-router-dom axios date-fns react-hot-toast react-hook-form zod @hookform/resolvers @headlessui/react @heroicons/react chart.js react-chartjs-2 react-barcode-scanner react-qr-reader react-table react-virtual react-intersection-observer swr zustand @tanstack/react-query react-dropzone react-datepicker react-phone-number-input react-credit-cards @stripe/stripe-js @stripe/react-stripe-js"
fi

# Create CSS file for styles
create_file "src/styles/features.css" "/* Feature Component Styles */

/* Core Purchasing */
.product-catalog {
  padding: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.bulk-pricing {
  margin: 1rem 0;
  padding: 0.5rem;
  background: #f8f9fa;
  border-radius: 4px;
}

/* Group Buying */
.live-group-buys {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.countdown-timer {
  font-family: monospace;
  font-size: 1.25rem;
  color: #dc3545;
}

.participant-tracker {
  margin: 1rem 0;
}

.progress-bar {
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background: #28a745;
  transition: width 0.3s ease;
}

/* Business Profiles */
.verified-badge .badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #28a745;
  color: white;
  border-radius: 4px;
  font-size: 0.875rem;
}

/* Dashboard Layout */
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding: 1.5rem;
}

.grid-item {
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.grid-item.span-2 {
  grid-column: span 2;
}

/* Supplier Ratings */
.supplier-ratings .stars {
  color: #ffc107;
  font-size: 1.25rem;
}

/* Inventory Alerts */
.low-stock-alerts {
  background: #fff3cd;
  border: 1px solid #ffeeba;
  border-radius: 4px;
  padding: 0.5rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
  
  .grid-item.span-2 {
    grid-column: span 1;
  }
}"

echo -e "\n${GREEN}✅ Feature setup complete!${NC}"
echo "=============================================================="
echo -e "\n${BLUE}Next steps:${NC}"
echo "1. Import and use these components in your pages"
echo "2. Set up your database schema for the new features"
echo "3. Create API endpoints for data persistence"
echo "4. Configure authentication for multi-user support"
echo "5. Add state management (Redux/Zustand) if needed"
echo "6. Test each feature module"
echo -e "\n${BLUE}Directory structure created:${NC}"
echo "src/features/"
echo "├── core-purchasing/     - Product catalog, bulk pricing, reordering"
echo "├── group-buying/        - Live group buys, countdowns, chat"
echo "├── business-profiles/   - Business profiles, networking"
echo "├── supplier-management/ - Vendor marketplace, ratings"
echo "├── inventory/           - Stock tracking, alerts, forecasting"
echo "├── savings-deals/       - Daily deals, flash sales, loyalty"
echo "├── payments-finance/    - Payment methods, credit, invoicing"
echo "├── logistics-delivery/  - Delivery scheduling, tracking"
echo "├── community-collaboration/ - Forums, ISO board, skill swap"
echo "└── admin-operations/    - Role management, approvals, reports"
echo -e "\n${BLUE}To start using the features:${NC}"
echo "1. Import components: import { LiveGroupBuys } from '@/features/group-buying/LiveGroupBuys'"
echo "2. Add routes to your app router"
echo "3. Connect API endpoints"
echo -e "\n${GREEN}Happy coding! 🚀${NC}"

# Make script executable
chmod +x setup-features.sh