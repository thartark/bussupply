from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('multipayment', __name__, url_prefix='/api/finance/multipayment')

@bp.route('/', methods=['GET'])
def get_multipayment():
    """Get MultiPayment information"""
    return jsonify({
        'feature': 'MultiPayment',
        'description': 'Multiple payment method support',
        'endpoint': '/api/finance/multipayment',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_multipayment():
    """Process MultiPayment request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': 'MultiPayment request received'
    })
