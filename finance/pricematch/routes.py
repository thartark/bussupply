from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('pricematch', __name__, url_prefix='/api/finance/pricematch')

@bp.route('/', methods=['GET'])
def get_pricematch():
    """Get PriceMatch information"""
    return jsonify({
        'feature': 'PriceMatch',
        'description': 'Price match requests',
        'endpoint': '/api/finance/pricematch',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_pricematch():
    """Process PriceMatch request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': 'PriceMatch request received'
    })
