var myModule = angular.module("ht", []);


myModule.controller("myModuleController", function ($scope, $location) {
    $scope.Url = $location.absUrl();
    $scope.Protocol = $location.protocol();
    $scope.Host = $location.host();
    $scope.Port = $location.port();
});
// myModule.controller("myModuleController", function ($scope) {
//     $scope.colors = ['red', 'green', 'pink', 'yellow', 'black', 'skyblue', 'magenta', 'olivered'];
// });

// myModule.directive("customDeal", function () {
//     var rk = "This is custom directive."
//     return { template: rk }
// });

// myModule.directive("menu", function () {
//     var dropdown = "<select ng-model = 'city'>";
//     dropdown += "<option>Delhi</option>";
//     dropdown += "<option>Mumbai</option>";
//     dropdown += "<option>Keral</option>";
//     dropdown += "<option>Rajasthan</option>";
//     dropdown += "<option>Raipur</option>";
//     return { template: dropdown };
// })

// myModule.controller("myModuleController", function ($scope) {


//     $scope.city = ["Delhi", "Mumbai"];
//     $scope.detail = [{ "Name": "Jitendra", "City": "Delhi" },
//     { "Name": "Rahul", "City": "Mumbai" }
//     ]

//     // $scope.name = "Jitendra";
//     // $scope.city = "Delhi";
//     // $scope.detail = () => {
//     //     return "This is function variable " + $scope.name;
//     // }
// });

// myModule.controller("myModuleController", function ($rootScope) {
//     $rootScope.name = "Jitendra";
//     $rootScope.city = "Delhi";


//     $rootScope.details = () => {
//         return "This is rootScope function variable " + $rootScope.name;
//     }
// });



