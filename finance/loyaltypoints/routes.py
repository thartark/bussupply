from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('loyaltypoints', __name__, url_prefix='/api/finance/loyaltypoints')

@bp.route('/', methods=['GET'])
def get_loyaltypoints():
    """Get LoyaltyPoints information"""
    return jsonify({
        'feature': 'LoyaltyPoints',
        'description': 'Rewards program',
        'endpoint': '/api/finance/loyaltypoints',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_loyaltypoints():
    """Process LoyaltyPoints request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': 'LoyaltyPoints request received'
    })
