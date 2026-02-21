from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('promocodes', __name__, url_prefix='/api/finance/promocodes')

@bp.route('/', methods=['GET'])
def get_promocodes():
    """Get PromoCodes information"""
    return jsonify({
        'feature': 'PromoCodes',
        'description': 'Promotional codes and flash sales',
        'endpoint': '/api/finance/promocodes',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_promocodes():
    """Process PromoCodes request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': 'PromoCodes request received'
    })
