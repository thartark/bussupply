from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('taxexempt', __name__, url_prefix='/api/finance/taxexempt')

@bp.route('/', methods=['GET'])
def get_taxexempt():
    """Get TaxExempt information"""
    return jsonify({
        'feature': 'TaxExempt',
        'description': 'Tax-exempt purchasing',
        'endpoint': '/api/finance/taxexempt',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_taxexempt():
    """Process TaxExempt request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': 'TaxExempt request received'
    })
