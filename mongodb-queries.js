// Select the database to use.
use('codingfactory');

db.getCollection('users').findOne
({'username': 'admin'},{'roles': 0})

db.getCollection('users').find({},{'username': 1, 'firstname':1, 'lastname':1}).sort({'firstname':1})

db.getCollection('users').find({'address.area':'area1'},{username:1, firstname:1, lastname:1, 'address.area':1})

db.getCollection('users').find({
    'phone.type':'work'
})

db.getCollection('users').find({
$or:[
    {'phone.number':'2101111111'},
    {'phone.number':'2103334444'}
]
})

db.getCollection('users').find({
    'phone.number': {$in:['2101111111',
    '2103334444']}

})